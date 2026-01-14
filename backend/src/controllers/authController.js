const bcrypt = require('bcryptjs');
const { pool } = require('../config/database');
const { generateAccessToken, generateRefreshToken } = require('../utils/jwt');
const { sendVerificationEmail, sendPasswordResetEmail } = require('../utils/emailService');
const { v4: uuidv4 } = require('uuid');

/**
 * Register new user
 */
const register = async (req, res) => {
    const connection = await pool.getConnection();

    try {
        const { email, password, full_name, phone, user_type = 'driver' } = req.body;

        // Check if user already exists
        const [existingUsers] = await connection.query(
            'SELECT id FROM users WHERE email = ?',
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Email already registered'
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(12);
        const password_hash = await bcrypt.hash(password, salt);

        // Start transaction
        await connection.beginTransaction();

        // Create user
        const [result] = await connection.query(
            'INSERT INTO users (email, password_hash, full_name, phone, user_type) VALUES (?, ?, ?, ?, ?)',
            [email, password_hash, full_name, phone, user_type]
        );

        const userId = result.insertId;

        // If driver, create driver profile
        if (user_type === 'driver') {
            await connection.query(
                'INSERT INTO drivers (user_id) VALUES (?)',
                [userId]
            );

            // Create free trial subscription
            const [plans] = await connection.query(
                'SELECT id FROM subscription_plans WHERE name = "Free Trial" LIMIT 1'
            );

            if (plans.length > 0) {
                const trialStart = new Date();
                const trialEnd = new Date();
                trialEnd.setDate(trialEnd.getDate() + 14); // 14 days trial

                await connection.query(
                    `INSERT INTO subscriptions (user_id, plan_id, status, trial_start, trial_end, current_period_start, current_period_end)
           VALUES (?, ?, 'trial', ?, ?, ?, ?)`,
                    [userId, plans[0].id, trialStart, trialEnd, trialStart, trialEnd]
                );
            }
        }

        await connection.commit();

        // Generate tokens
        const accessToken = generateAccessToken(userId);
        const refreshToken = generateRefreshToken(userId);

        // Send verification email (non-blocking)
        const verificationToken = uuidv4();
        // In production, store this token in database or cache
        sendVerificationEmail(email, verificationToken).catch(err =>
            console.error('Verification email failed:', err)
        );

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            data: {
                user: {
                    id: userId,
                    email,
                    full_name,
                    user_type
                },
                tokens: {
                    accessToken,
                    refreshToken
                }
            }
        });

    } catch (error) {
        await connection.rollback();
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Registration failed',
            error: error.message
        });
    } finally {
        connection.release();
    }
};

/**
 * Login user
 */
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Get user
        const [users] = await pool.query(
            'SELECT id, email, password_hash, full_name, user_type, email_verified FROM users WHERE email = ? AND deleted_at IS NULL',
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const user = users[0];

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password_hash);

        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Generate tokens
        const accessToken = generateAccessToken(user.id);
        const refreshToken = generateRefreshToken(user.id);

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    full_name: user.full_name,
                    user_type: user.user_type,
                    email_verified: user.email_verified
                },
                tokens: {
                    accessToken,
                    refreshToken
                }
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Login failed',
            error: error.message
        });
    }
};

/**
 * Get current user profile
 */
const getProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const [users] = await pool.query(
            `SELECT u.id, u.email, u.full_name, u.phone, u.profile_photo_url, u.user_type, u.email_verified,
              d.driver_id_number, d.license_number, d.bank_account, d.bank_routing
       FROM users u
       LEFT JOIN drivers d ON u.id = d.user_id
       WHERE u.id = ? AND u.deleted_at IS NULL`,
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Get subscription info if driver
        let subscription = null;
        if (users[0].user_type === 'driver') {
            const [subs] = await pool.query(
                `SELECT s.*, sp.name as plan_name, sp.price_monthly
         FROM subscriptions s
         JOIN subscription_plans sp ON s.plan_id = sp.id
         WHERE s.user_id = ?
         ORDER BY s.created_at DESC
         LIMIT 1`,
                [userId]
            );
            if (subs.length > 0) {
                subscription = subs[0];
            }
        }

        res.json({
            success: true,
            data: {
                user: users[0],
                subscription
            }
        });

    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get profile',
            error: error.message
        });
    }
};

/**
 * Update user profile
 */
const updateProfile = async (req, res) => {
    const connection = await pool.getConnection();

    try {
        const userId = req.user.id;
        const { full_name, phone, driver_id_number, license_number, bank_account, bank_routing } = req.body;

        await connection.beginTransaction();

        // Update user
        await connection.query(
            'UPDATE users SET full_name = ?, phone = ? WHERE id = ?',
            [full_name, phone, userId]
        );

        // Update driver info if exists
        if (req.user.user_type === 'driver') {
            await connection.query(
                `UPDATE drivers 
         SET driver_id_number = ?, license_number = ?, bank_account = ?, bank_routing = ?
         WHERE user_id = ?`,
                [driver_id_number, license_number, bank_account, bank_routing, userId]
            );
        }

        await connection.commit();

        res.json({
            success: true,
            message: 'Profile updated successfully'
        });

    } catch (error) {
        await connection.rollback();
        console.error('Update profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update profile',
            error: error.message
        });
    } finally {
        connection.release();
    }
};

/**
 * Request password reset
 */
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const [users] = await pool.query(
            'SELECT id, email FROM users WHERE email = ? AND deleted_at IS NULL',
            [email]
        );

        // Always return success to prevent email enumeration
        if (users.length === 0) {
            return res.json({
                success: true,
                message: 'If the email exists, a password reset link has been sent'
            });
        }

        // Generate reset token
        const resetToken = uuidv4();
        // In production, store this token in database with expiration

        // Send reset email
        await sendPasswordResetEmail(email, resetToken);

        res.json({
            success: true,
            message: 'If the email exists, a password reset link has been sent'
        });

    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to process password reset request'
        });
    }
};

/**
 * Logout user
 */
const logout = async (req, res) => {
    try {
        // In a more complex system, you would invalidate the refresh token here
        res.json({
            success: true,
            message: 'Logout successful'
        });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({
            success: false,
            message: 'Logout failed'
        });
    }
};

module.exports = {
    register,
    login,
    getProfile,
    updateProfile,
    forgotPassword,
    logout
};
