const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
    register,
    login,
    getProfile,
    updateProfile,
    forgotPassword,
    logout
} = require('../controllers/authController');
const { authMiddleware } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

/**
 * @route   POST /api/v1/auth/register
 * @desc    Register new user
 * @access  Public
 */
router.post(
    '/register',
    [
        body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
        body('password')
            .isLength({ min: 8 })
            .withMessage('Password must be at least 8 characters')
            .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
            .withMessage('Password must contain uppercase, lowercase, number and special character'),
        body('full_name').trim().notEmpty().withMessage('Full name is required'),
        body('phone').optional().isMobilePhone(),
        body('user_type').optional().isIn(['driver', 'admin', 'accountant'])
    ],
    validate,
    register
);

/**
 * @route   POST /api/v1/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post(
    '/login',
    [
        body('email').isEmail().normalizeEmail(),
        body('password').notEmpty()
    ],
    validate,
    login
);

/**
 * @route   GET /api/v1/auth/profile
 * @desc    Get current user profile
 * @access  Private
 */
router.get('/profile', authMiddleware, getProfile);

/**
 * @route   PUT /api/v1/auth/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put(
    '/profile',
    authMiddleware,
    [
        body('full_name').trim().notEmpty(),
        body('phone').optional().isMobilePhone()
    ],
    validate,
    updateProfile
);

/** * @route   POST /api/v1/auth/forgot-password
 * @desc    Request password reset
 * @access  Public
 */
router.post(
    '/forgot-password',
    [body('email').isEmail().normalizeEmail()],
    validate,
    forgotPassword
);

/**
 * @route   POST /api/v1/auth/logout
 * @desc    Logout user
 * @access  Private
 */
router.post('/logout', authMiddleware, logout);

module.exports = router;
