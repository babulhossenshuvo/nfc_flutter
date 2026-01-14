const { pool } = require('../config/database');

/**
 * Create new client
 */
const createClient = async (req, res) => {
    try {
        const userId = req.user.id;
        const {
            name,
            contact_person,
            email,
            billing_department_email,
            phone,
            address,
            city,
            state,
            zip_code,
            country = 'USA',
            client_id_number,
            billing_terms = 'Net 30',
            default_tax_rate = 0
        } = req.body;

        const [result] = await pool.query(
            `INSERT INTO clients 
       (user_id, name, contact_person, email, billing_department_email, phone, address, 
        city, state, zip_code, country, client_id_number, billing_terms, default_tax_rate)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [userId, name, contact_person, email, billing_department_email, phone, address,
                city, state, zip_code, country, client_id_number, billing_terms, default_tax_rate]
        );

        res.status(201).json({
            success: true,
            message: 'Client created successfully',
            data: {
                client_id: result.insertId
            }
        });

    } catch (error) {
        console.error('Create client error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create client',
            error: error.message
        });
    }
};

/**
 * Get all clients for user
 */
const getClients = async (req, res) => {
    try {
        const userId = req.user.id;
        const { search, is_active = 'true' } = req.query;

        let query = 'SELECT * FROM clients WHERE user_id = ?';
        const params = [userId];

        if (is_active !== 'all') {
            query += ' AND is_active = ?';
            params.push(is_active === 'true');
        }

        if (search) {
            query += ' AND (name LIKE ? OR email LIKE ? OR phone LIKE ?)';
            const searchTerm = `%${search}%`;
            params.push(searchTerm, searchTerm, searchTerm);
        }

        query += ' ORDER BY name ASC';

        const [clients] = await pool.query(query, params);

        res.json({
            success: true,
            data: {
                clients
            }
        });

    } catch (error) {
        console.error('Get clients error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get clients',
            error: error.message
        });
    }
};

/**
 * Get single client by ID
 */
const getClientById = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const [clients] = await pool.query(
            'SELECT * FROM clients WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (clients.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Client not found'
            });
        }

        // Get invoice statistics for this client
        const [stats] = await pool.query(
            `SELECT 
         COUNT(*) as total_invoices,
         SUM(CASE WHEN status = 'paid' THEN total_amount ELSE 0 END) as total_paid,
         SUM(CASE WHEN status = 'pending' OR status = 'sent' THEN total_amount ELSE 0 END) as total_pending
       FROM invoices
       WHERE client_id = ? AND deleted_at IS NULL`,
            [id]
        );

        res.json({
            success: true,
            data: {
                client: clients[0],
                statistics: stats[0]
            }
        });

    } catch (error) {
        console.error('Get client error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get client',
            error: error.message
        });
    }
};

/**
 * Update client
 */
const updateClient = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const {
            name,
            contact_person,
            email,
            billing_department_email,
            phone,
            address,
            city,
            state,
            zip_code,
            country,
            client_id_number,
            billing_terms,
            default_tax_rate,
            is_active
        } = req.body;

        const [result] = await pool.query(
            `UPDATE clients 
       SET name = ?, contact_person = ?, email = ?, billing_department_email = ?,
           phone = ?, address = ?, city = ?, state = ?, zip_code = ?, country = ?,
           client_id_number = ?, billing_terms = ?, default_tax_rate = ?, is_active = ?
       WHERE id = ? AND user_id = ?`,
            [name, contact_person, email, billing_department_email, phone, address,
                city, state, zip_code, country, client_id_number, billing_terms,
                default_tax_rate, is_active, id, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Client not found'
            });
        }

        res.json({
            success: true,
            message: 'Client updated successfully'
        });

    } catch (error) {
        console.error('Update client error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update client',
            error: error.message
        });
    }
};

/**
 * Delete client
 */
const deleteClient = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        // Check if client has invoices
        const [invoices] = await pool.query(
            'SELECT COUNT(*) as count FROM invoices WHERE client_id = ? AND deleted_at IS NULL',
            [id]
        );

        if (invoices[0].count > 0) {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete client with existing invoices. Deactivate instead.'
            });
        }

        const [result] = await pool.query(
            'DELETE FROM clients WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Client not found'
            });
        }

        res.json({
            success: true,
            message: 'Client deleted successfully'
        });

    } catch (error) {
        console.error('Delete client error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete client',
            error: error.message
        });
    }
};

module.exports = {
    createClient,
    getClients,
    getClientById,
    updateClient,
    deleteClient
};
