const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
    createClient,
    getClients,
    getClientById,
    updateClient,
    deleteClient
} = require('../controllers/clientController');
const { authMiddleware } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

/**
 * @route   POST /api/v1/clients
 * @desc    Create new client
 * @access  Private
 */
router.post(
    '/',
    authMiddleware,
    [
        body('name').trim().notEmpty().withMessage('Client name is required'),
        body('email').optional().isEmail().normalizeEmail(),
        body('billing_department_email').optional().isEmail().normalizeEmail(),
        body('phone').optional().trim(),
        body('billing_terms').optional().trim(),
        body('default_tax_rate').optional().isFloat({ min: 0, max: 100 })
    ],
    validate,
    createClient
);

/**
 * @route   GET /api/v1/clients
 * @desc    Get all clients
 * @access  Private
 */
router.get('/', authMiddleware, getClients);

/**
 * @route   GET /api/v1/clients/:id
 * @desc    Get client by ID
 * @access  Private
 */
router.get('/:id', authMiddleware, getClientById);

/**
 * @route   PUT /api/v1/clients/:id
 * @desc    Update client
 * @access  Private
 */
router.put(
    '/:id',
    authMiddleware,
    [
        body('name').trim().notEmpty(),
        body('email').optional().isEmail().normalizeEmail(),
        body('billing_department_email').optional().isEmail().normalizeEmail()
    ],
    validate,
    updateClient
);

/**
 * @route   DELETE /api/v1/clients/:id
 * @desc    Delete client
 * @access  Private
 */
router.delete('/:id', authMiddleware, deleteClient);

module.exports = router;
