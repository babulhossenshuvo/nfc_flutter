const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
    createInvoice,
    getInvoices,
    getInvoiceById,
    updateInvoice,
    deleteInvoice,
    sendInvoice,
    markAsPaid,
    getAnalytics
} = require('../controllers/invoiceController');
const { authMiddleware } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

/**
 * @route   POST /api/v1/invoices
 * @desc    Create new invoice
 * @access  Private
 */
router.post(
    '/',
    authMiddleware,
    [
        body('client_id').isInt(),
        body('invoice_date').isDate(),
        body('items').isArray({ min: 1 }).withMessage('At least one item required'),
        body('items.*.description').trim().notEmpty(),
        body('items.*.quantity').isFloat({ min: 0 }),
        body('items.*.rate').isFloat({ min: 0 })
    ],
    validate,
    createInvoice
);

/**
 * @route   GET /api/v1/invoices
 * @desc    Get all invoices
 * @access  Private
 */
router.get('/', authMiddleware, getInvoices);

/**
 * @route   GET /api/v1/invoices/analytics
 * @desc    Get invoice analytics
 * @access  Private
 */
router.get('/analytics', authMiddleware, getAnalytics);

/**
 * @route   GET /api/v1/invoices/:id
 * @desc    Get invoice by ID
 * @access  Private
 */
router.get('/:id', authMiddleware, getInvoiceById);

/**
 * @route   PUT /api/v1/invoices/:id
 * @desc    Update invoice
 * @access  Private
 */
router.put(
    '/:id',
    authMiddleware,
    [
        body('client_id').isInt(),
        body('invoice_date').isDate(),
        body('items').isArray({ min: 1 }),
        body('items.*.description').trim().notEmpty(),
        body('items.*.quantity').isFloat({ min: 0 }),
        body('items.*.rate').isFloat({ min: 0 })
    ],
    validate,
    updateInvoice
);

/**
 * @route   DELETE /api/v1/invoices/:id
 * @desc    Delete invoice
 * @access  Private
 */
router.delete('/:id', authMiddleware, deleteInvoice);

/**
 * @route   POST /api/v1/invoices/:id/send
 * @desc    Send invoice via email
 * @access  Private
 */
router.post('/:id/send', authMiddleware, sendInvoice);

/**
 * @route   POST /api/v1/invoices/:id/mark-paid
 * @desc    Mark invoice as paid
 * @access  Private
 */
router.post('/:id/mark-paid', authMiddleware, markAsPaid);

module.exports = router;
