const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const { upload, handleUploadError } = require('../middleware/upload');
const { pool } = require('../config/database');
const path = require('path');

/**
 * @route   POST /api/v1/attachments/upload
 * @desc    Upload invoice attachment
 * @access  Private
 */
router.post(
    '/upload',
    authMiddleware,
    upload.array('files', 5), // Max 5 files
    handleUploadError,
    async (req, res) => {
        try {
            if (!req.files || req.files.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: 'No files uploaded'
                });
            }

            const uploadedFiles = req.files.map(file => ({
                file_name: file.filename,
                file_url: `/uploads/${file.filename}`,
                file_size: file.size,
                file_type: file.mimetype,
                original_name: file.originalname
            }));

            res.json({
                success: true,
                message: 'Files uploaded successfully',
                data: {
                    files: uploadedFiles
                }
            });

        } catch (error) {
            console.error('Upload error:', error);
            res.status(500).json({
                success: false,
                message: 'Upload failed',
                error: error.message
            });
        }
    }
);

/**
 * @route   POST /api/v1/attachments/:invoiceId
 * @desc    Attach files to invoice
 * @access  Private
 */
router.post(
    '/:invoiceId',
    authMiddleware,
    async (req, res) => {
        const connection = await pool.getConnection();

        try {
            const { invoiceId } = req.params;
            const { files } = req.body; // Array of file objects from upload

            // Verify invoice belongs to user
            const [invoices] = await connection.query(
                'SELECT id FROM invoices WHERE id = ? AND user_id = ?',
                [invoiceId, req.user.id]
            );

            if (invoices.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Invoice not found'
                });
            }

            await connection.beginTransaction();

            // Insert attachments
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                await connection.query(
                    `INSERT INTO attachments (invoice_id, file_name, file_url, file_size, file_type, caption, display_order)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    [invoiceId, file.file_name, file.file_url, file.file_size, file.file_type, file.caption || '', i]
                );
            }

            await connection.commit();

            res.json({
                success: true,
                message: 'Attachments added to invoice'
            });

        } catch (error) {
            await connection.rollback();
            console.error('Attach files error:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to attach files',
                error: error.message
            });
        } finally {
            connection.release();
        }
    }
);

/**
 * @route   DELETE /api/v1/attachments/:id
 * @desc    Delete attachment
 * @access  Private
 */
router.delete(
    '/:id',
    authMiddleware,
    async (req, res) => {
        try {
            const { id } = req.params;

            // Verify attachment belongs to user's invoice
            const [attachments] = await pool.query(
                `SELECT a.* FROM attachments a
         JOIN invoices i ON a.invoice_id = i.id
         WHERE a.id = ? AND i.user_id = ?`,
                [id, req.user.id]
            );

            if (attachments.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Attachment not found'
                });
            }

            // Delete from database
            await pool.query('DELETE FROM attachments WHERE id = ?', [id]);

            // TODO: Delete physical file from storage

            res.json({
                success: true,
                message: 'Attachment deleted'
            });

        } catch (error) {
            console.error('Delete attachment error:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to delete attachment',
                error: error.message
            });
        }
    }
);

module.exports = router;
