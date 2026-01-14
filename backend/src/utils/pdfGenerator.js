const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

/**
 * Generate professional invoice PDF
 */
const generateInvoicePDF = async (invoice, items, client, driver, attachments = []) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50, size: 'A4' });
            const fileName = `invoice-${invoice.invoice_number}.pdf`;
            const filePath = path.join(process.env.UPLOAD_DIR || './uploads', fileName);

            // Ensure upload directory exists
            if (!fs.existsSync(process.env.UPLOAD_DIR || './uploads')) {
                fs.mkdirSync(process.env.UPLOAD_DIR || './uploads', { recursive: true });
            }

            const stream = fs.createWriteStream(filePath);
            doc.pipe(stream);

            // Header
            doc.fontSize(24).fillColor('#2563eb').text('INVOICE', 50, 50);

            // Driver/Company Info
            doc.fontSize(10).fillColor('#000000');
            doc.text(driver.full_name, 50, 100);
            doc.text(driver.email, 50, 115);
            if (driver.phone) doc.text(driver.phone, 50, 130);

            // Invoice Details
            doc.fontSize(10);
            doc.text(`Invoice #: ${invoice.invoice_number}`, 350, 100);
            doc.text(`Date: ${new Date(invoice.invoice_date).toLocaleDateString()}`, 350, 115);
            doc.text(`Due Date: ${invoice.payment_terms}`, 350, 130);
            if (invoice.delivery_date) {
                doc.text(`Delivery Date: ${new Date(invoice.delivery_date).toLocaleDateString()}`, 350, 145);
            }

            // Bill To
            doc.fontSize(12).fillColor('#374151').text('Bill To:', 50, 180);
            doc.fontSize(10).fillColor('#000000');
            doc.text(client.name, 50, 200);
            if (client.contact_person) doc.text(client.contact_person, 50, 215);
            if (client.address) {
                doc.text(client.address, 50, 230);
                doc.text(`${client.city}, ${client.state} ${client.zip_code}`, 50, 245);
            }
            doc.text(client.billing_department_email || client.email, 50, 260);

            // Line Items Table
            const tableTop = 320;
            doc.fontSize(10).fillColor('#374151');

            // Table Headers
            doc.text('Description', 50, tableTop);
            doc.text('Qty', 300, tableTop);
            doc.text('Rate', 370, tableTop);
            doc.text('Amount', 470, tableTop);

            // Draw header line
            doc.moveTo(50, tableTop + 15).lineTo(550, tableTop + 15).stroke();

            // Line Items
            let yPosition = tableTop + 25;
            doc.fillColor('#000000');

            items.forEach((item, index) => {
                if (yPosition > 700) {
                    doc.addPage();
                    yPosition = 50;
                }

                doc.text(item.description, 50, yPosition, { width: 230 });
                doc.text(item.quantity.toString(), 300, yPosition);
                doc.text(`$${parseFloat(item.rate).toFixed(2)}`, 370, yPosition);
                doc.text(`$${parseFloat(item.subtotal).toFixed(2)}`, 470, yPosition);

                yPosition += 30;
            });

            // Totals
            yPosition += 20;
            doc.moveTo(50, yPosition).lineTo(550, yPosition).stroke();
            yPosition += 15;

            // Subtotal
            doc.text('Subtotal:', 370, yPosition);
            doc.text(`$${parseFloat(invoice.subtotal).toFixed(2)}`, 470, yPosition);
            yPosition += 20;

            // Tax
            if (invoice.tax_amount > 0) {
                doc.text('Tax:', 370, yPosition);
                doc.text(`$${parseFloat(invoice.tax_amount).toFixed(2)}`, 470, yPosition);
                yPosition += 20;
            }

            // Discount
            if (invoice.discount_amount > 0) {
                doc.text('Discount:', 370, yPosition);
                doc.text(`-$${parseFloat(invoice.discount_amount).toFixed(2)}`, 470, yPosition);
                yPosition += 20;
            }

            // Total
            doc.fontSize(12).fillColor('#2563eb');
            doc.text('Total:', 370, yPosition);
            doc.text(`$${parseFloat(invoice.total_amount).toFixed(2)}`, 470, yPosition);

            // Notes
            if (invoice.notes) {
                yPosition += 50;
                if (yPosition > 700) {
                    doc.addPage();
                    yPosition = 50;
                }
                doc.fontSize(10).fillColor('#374151');
                doc.text('Notes:', 50, yPosition);
                doc.fillColor('#000000');
                doc.text(invoice.notes, 50, yPosition + 15, { width: 500 });
            }

            // Footer
            const pageCount = doc.bufferedPageRange().count;
            for (let i = 0; i < pageCount; i++) {
                doc.switchToPage(i);
                doc.fontSize(8).fillColor('#6b7280');
                doc.text(
                    `Page ${i + 1} of ${pageCount}`,
                    50,
                    doc.page.height - 50,
                    { align: 'center' }
                );
            }

            doc.end();

            stream.on('finish', () => {
                resolve({ fileName, filePath });
            });

            stream.on('error', (error) => {
                reject(error);
            });

        } catch (error) {
            reject(error);
        }
    });
};

module.exports = { generateInvoicePDF };
