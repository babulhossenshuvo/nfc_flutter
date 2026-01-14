const { pool } = require('../config/database');
const { generateInvoicePDF } = require('../utils/pdfGenerator');
const { sendInvoiceEmail } = require('../utils/emailService');
const { format } = require('date-fns');

/**
 * Create new invoice
 */
const createInvoice = async (req, res) => {
    const connection = await pool.getConnection();

    try {
        const userId = req.user.id;
        const {
            client_id,
            invoice_date,
            delivery_date,
            delivery_location,
            payment_terms,
            notes,
            items, // Array of line items
            tax_rate = 0,
            discount_amount = 0
        } = req.body;

        // Validate client belongs to user
        const [clients] = await connection.query(
            'SELECT * FROM clients WHERE id = ? AND user_id = ?',
            [client_id, userId]
        );

        if (clients.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Client not found'
            });
        }

        // Calculate totals
        let subtotal = 0;
        items.forEach(item => {
            const itemSubtotal = parseFloat(item.quantity) * parseFloat(item.rate);
            subtotal += itemSubtotal;
        });

        const tax_amount = subtotal * (tax_rate / 100);
        const total_amount = subtotal + tax_amount - parseFloat(discount_amount);

        // Generate unique invoice number
        const year = new Date().getFullYear();
        const [lastInvoice] = await connection.query(
            'SELECT invoice_number FROM invoices ORDER BY id DESC LIMIT 1'
        );

        let invoiceNumber;
        if (lastInvoice.length > 0) {
            const lastNumber = parseInt(lastInvoice[0].invoice_number.split('-')[2]);
            invoiceNumber = `INV-${year}-${String(lastNumber + 1).padStart(3, '0')}`;
        } else {
            invoiceNumber = `INV-${year}-001`;
        }

        await connection.beginTransaction();

        // Create invoice
        const [invoiceResult] = await connection.query(
            `INSERT INTO invoices 
       (user_id, client_id, invoice_number, invoice_date, delivery_date, delivery_location, 
        status, subtotal, tax_amount, discount_amount, total_amount, payment_terms, notes)
       VALUES (?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?, ?, ?, ?)`,
            [userId, client_id, invoiceNumber, invoice_date, delivery_date, delivery_location,
                subtotal, tax_amount, discount_amount, total_amount, payment_terms, notes]
        );

        const invoiceId = invoiceResult.insertId;

        // Create invoice items
        for (const item of items) {
            const itemSubtotal = parseFloat(item.quantity) * parseFloat(item.rate);
            const itemTax = itemSubtotal * (tax_rate / 100);

            await connection.query(
                `INSERT INTO invoice_items (invoice_id, description, quantity, rate, subtotal, tax_amount)
         VALUES (?, ?, ?, ?, ?, ?)`,
                [invoiceId, item.description, item.quantity, item.rate, itemSubtotal, itemTax]
            );
        }

        await connection.commit();

        res.status(201).json({
            success: true,
            message: 'Invoice created successfully',
            data: {
                invoice_id: invoiceId,
                invoice_number: invoiceNumber
            }
        });

    } catch (error) {
        await connection.rollback();
        console.error('Create invoice error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create invoice',
            error: error.message
        });
    } finally {
        connection.release();
    }
};

/**
 * Get all invoices for user
 */
const getInvoices = async (req, res) => {
    try {
        const userId = req.user.id;
        const { status, client_id, start_date, end_date, page = 1, limit = 20 } = req.query;

        let query = `
      SELECT i.*, c.name as client_name, c.email as client_email
      FROM invoices i
      JOIN clients c ON i.client_id = c.id
      WHERE i.user_id = ? AND i.deleted_at IS NULL
    `;
        const params = [userId];

        // Apply filters
        if (status) {
            query += ' AND i.status = ?';
            params.push(status);
        }

        if (client_id) {
            query += ' AND i.client_id = ?';
            params.push(client_id);
        }

        if (start_date && end_date) {
            query += ' AND i.invoice_date BETWEEN ? AND ?';
            params.push(start_date, end_date);
        }

        // Add pagination
        query += ' ORDER BY i.created_at DESC LIMIT ? OFFSET ?';
        const offset = (page - 1) * limit;
        params.push(parseInt(limit), offset);

        const [invoices] = await pool.query(query, params);

        // Get total count
        let countQuery = 'SELECT COUNT(*) as total FROM invoices WHERE user_id = ? AND deleted_at IS NULL';
        const countParams = [userId];

        if (status) {
            countQuery += ' AND status = ?';
            countParams.push(status);
        }

        const [countResult] = await pool.query(countQuery, countParams);
        const total = countResult[0].total;

        res.json({
            success: true,
            data: {
                invoices,
                pagination: {
                    page: parseInt(page),
                    limit: parseInt(limit),
                    total,
                    pages: Math.ceil(total / limit)
                }
            }
        });

    } catch (error) {
        console.error('Get invoices error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get invoices',
            error: error.message
        });
    }
};

/**
 * Get single invoice by ID
 */
const getInvoiceById = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const [invoices] = await pool.query(
            `SELECT i.*, c.name as client_name, c.email as client_email, 
              c.billing_department_email, c.address, c.city, c.state, c.zip_code
       FROM invoices i
       JOIN clients c ON i.client_id = c.id
       WHERE i.id = ? AND i.user_id = ? AND i.deleted_at IS NULL`,
            [id, userId]
        );

        if (invoices.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Invoice not found'
            });
        }

        // Get invoice items
        const [items] = await pool.query(
            'SELECT * FROM invoice_items WHERE invoice_id = ?',
            [id]
        );

        // Get attachments
        const [attachments] = await pool.query(
            'SELECT * FROM attachments WHERE invoice_id = ? ORDER BY display_order',
            [id]
        );

        res.json({
            success: true,
            data: {
                invoice: invoices[0],
                items,
                attachments
            }
        });

    } catch (error) {
        console.error('Get invoice error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get invoice',
            error: error.message
        });
    }
};

/**
 * Update invoice
 */
const updateInvoice = async (req, res) => {
    const connection = await pool.getConnection();

    try {
        const userId = req.user.id;
        const { id } = req.params;
        const {
            client_id,
            invoice_date,
            delivery_date,
            delivery_location,
            payment_terms,
            notes,
            items,
            tax_rate = 0,
            discount_amount = 0
        } = req.body;

        // Check invoice exists and belongs to user
        const [existingInvoices] = await connection.query(
            'SELECT * FROM invoices WHERE id = ? AND user_id = ? AND status IN ("draft", "pending")',
            [id, userId]
        );

        if (existingInvoices.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Invoice not found or cannot be edited'
            });
        }

        // Calculate totals
        let subtotal = 0;
        items.forEach(item => {
            subtotal += parseFloat(item.quantity) * parseFloat(item.rate);
        });

        const tax_amount = subtotal * (tax_rate / 100);
        const total_amount = subtotal + tax_amount - parseFloat(discount_amount);

        await connection.beginTransaction();

        // Update invoice
        await connection.query(
            `UPDATE invoices 
       SET client_id = ?, invoice_date = ?, delivery_date = ?, delivery_location = ?,
           subtotal = ?, tax_amount = ?, discount_amount = ?, total_amount = ?,
           payment_terms = ?, notes = ?
       WHERE id = ?`,
            [client_id, invoice_date, delivery_date, delivery_location,
                subtotal, tax_amount, discount_amount, total_amount,
                payment_terms, notes, id]
        );

        // Delete old items
        await connection.query('DELETE FROM invoice_items WHERE invoice_id = ?', [id]);

        // Insert new items
        for (const item of items) {
            const itemSubtotal = parseFloat(item.quantity) * parseFloat(item.rate);
            const itemTax = itemSubtotal * (tax_rate / 100);

            await connection.query(
                `INSERT INTO invoice_items (invoice_id, description, quantity, rate, subtotal, tax_amount)
         VALUES (?, ?, ?, ?, ?, ?)`,
                [id, item.description, item.quantity, item.rate, itemSubtotal, itemTax]
            );
        }

        await connection.commit();

        res.json({
            success: true,
            message: 'Invoice updated successfully'
        });

    } catch (error) {
        await connection.rollback();
        console.error('Update invoice error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update invoice',
            error: error.message
        });
    } finally {
        connection.release();
    }
};

/**
 * Delete invoice (soft delete)
 */
const deleteInvoice = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        // Only allow deletion of draft invoices
        const [result] = await pool.query(
            'UPDATE invoices SET deleted_at = NOW() WHERE id = ? AND user_id = ? AND status = "draft"',
            [id, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Invoice not found or cannot be deleted'
            });
        }

        res.json({
            success: true,
            message: 'Invoice deleted successfully'
        });

    } catch (error) {
        console.error('Delete invoice error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete invoice',
            error: error.message
        });
    }
};

/**
 * Send invoice via email
 */
const sendInvoice = async (req, res) => {
    const connection = await pool.getConnection();

    try {
        const userId = req.user.id;
        const { id } = req.params;

        // Get complete invoice data
        const [invoices] = await connection.query(
            `SELECT i.*, c.name as client_name, c.email, c.billing_department_email,
              c.address, c.city, c.state, c.zip_code
       FROM invoices i
       JOIN clients c ON i.client_id = c.id
       WHERE i.id = ? AND i.user_id = ?`,
            [id, userId]
        );

        if (invoices.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Invoice not found'
            });
        }

        const invoice = invoices[0];

        // Get items
        const [items] = await connection.query(
            'SELECT * FROM invoice_items WHERE invoice_id = ?',
            [id]
        );

        // Get driver info
        const [drivers] = await connection.query(
            'SELECT u.full_name, u.email, u.phone FROM users u WHERE u.id = ?',
            [userId]
        );

        // Generate PDF
        const { filePath } = await generateInvoicePDF(
            invoice,
            items,
            { ...invoice, name: invoice.client_name },
            drivers[0]
        );

        // Update PDF URL
        await connection.query(
            'UPDATE invoices SET pdf_url = ? WHERE id = ?',
            [filePath, id]
        );

        // Send email
        const recipientEmail = invoice.billing_department_email || invoice.email;
        await sendInvoiceEmail(recipientEmail, invoice, filePath);

        // Update invoice status and sent_at
        await connection.query(
            'UPDATE invoices SET status = "sent", sent_at = NOW() WHERE id = ?',
            [id]
        );

        // Log email
        await connection.query(
            `INSERT INTO email_logs (invoice_id, recipient_email, subject, status)
       VALUES (?, ?, ?, 'sent')`,
            [id, recipientEmail, `Invoice ${invoice.invoice_number}`]
        );

        res.json({
            success: true,
            message: 'Invoice sent successfully',
            data: {
                recipient: recipientEmail
            }
        });

    } catch (error) {
        console.error('Send invoice error:', error);

        // Log failed email
        try {
            await connection.query(
                `INSERT INTO email_logs (invoice_id, recipient_email, subject, status, error_message)
         VALUES (?, ?, ?, 'failed', ?)`,
                [req.params.id, 'unknown', 'Invoice Send Failed', error.message]
            );
        } catch (logError) {
            console.error('Failed to log email error:', logError);
        }

        res.status(500).json({
            success: false,
            message: 'Failed to send invoice',
            error: error.message
        });
    } finally {
        connection.release();
    }
};

/**
 * Mark invoice as paid
 */
const markAsPaid = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const [result] = await pool.query(
            'UPDATE invoices SET status = "paid", paid_at = NOW() WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Invoice not found'
            });
        }

        res.json({
            success: true,
            message: 'Invoice marked as paid'
        });

    } catch (error) {
        console.error('Mark as paid error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to mark invoice as paid',
            error: error.message
        });
    }
};

/**
 * Get invoice analytics
 */
const getAnalytics = async (req, res) => {
    try {
        const userId = req.user.id;

        // Total invoices
        const [totalCount] = await pool.query(
            'SELECT COUNT(*) as total FROM invoices WHERE user_id = ? AND deleted_at IS NULL',
            [userId]
        );

        // Total amount
        const [totalAmount] = await pool.query(
            'SELECT SUM(total_amount) as total FROM invoices WHERE user_id = ? AND deleted_at IS NULL',
            [userId]
        );

        // Status breakdown
        const [statusBreakdown] = await pool.query(
            `SELECT status, COUNT(*) as count, SUM(total_amount) as amount
       FROM invoices
       WHERE user_id = ? AND deleted_at IS NULL
       GROUP BY status`,
            [userId]
        );

        // Monthly trend (last 6 months)
        const [monthlyTrend] = await pool.query(
            `SELECT 
         DATE_FORMAT(invoice_date, '%Y-%m') as month,
         COUNT(*) as count,
         SUM(total_amount) as amount
       FROM invoices
       WHERE user_id = ? AND deleted_at IS NULL
         AND invoice_date >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
       GROUP BY DATE_FORMAT(invoice_date, '%Y-%m')
       ORDER BY month DESC`,
            [userId]
        );

        res.json({
            success: true,
            data: {
                total_invoices: totalCount[0].total,
                total_amount: totalAmount[0].total || 0,
                status_breakdown: statusBreakdown,
                monthly_trend: monthlyTrend
            }
        });

    } catch (error) {
        console.error('Get analytics error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get analytics',
            error: error.message
        });
    }
};

module.exports = {
    createInvoice,
    getInvoices,
    getInvoiceById,
    updateInvoice,
    deleteInvoice,
    sendInvoice,
    markAsPaid,
    getAnalytics
};
