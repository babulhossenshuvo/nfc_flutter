// Extended mock data for SaaS Admin features

import { mockUsers, mockInvoices, mockClients } from './mockData';

// All platform users (SaaS owner can see all)
export const mockAllUsers = [
    {
        id: 1,
        email: 'john.driver@example.com',
        full_name: 'John Driver',
        phone: '+1 (555) 123-4567',
        user_type: 'driver',
        email_verified: true,
        subscription_status: 'trial',
        subscription_plan: 'Free Trial',
        total_invoices: 5,
        total_revenue: 4218.63,
        created_at: '2024-01-15T10:00:00Z',
        last_login: '2024-03-25T09:30:00Z',
        is_active: true
    },
    {
        id: 2,
        email: 'sarah.miller@example.com',
        full_name: 'Sarah Miller',
        phone: '+1 (555) 234-5678',
        user_type: 'driver',
        email_verified: true,
        subscription_status: 'active',
        subscription_plan: 'Professional',
        total_invoices: 12,
        total_revenue: 8950.00,
        created_at: '2024-02-01T10:00:00Z',
        last_login: '2024-03-24T14:22:00Z',
        is_active: true
    },
    {
        id: 3,
        email: 'mike.johnson@example.com',
        full_name: 'Mike Johnson',
        phone: '+1 (555) 345-6789',
        user_type: 'driver',
        email_verified: true,
        subscription_status: 'active',
        subscription_plan: 'Basic',
        total_invoices: 8,
        total_revenue: 3200.00,
        created_at: '2024-02-10T10:00:00Z',
        last_login: '2024-03-23T11:15:00Z',
        is_active: true
    },
    {
        id: 4,
        email: 'emily.davis@example.com',
        full_name: 'Emily Davis',
        phone: '+1 (555) 456-7890',
        user_type: 'driver',
        email_verified: false,
        subscription_status: 'trial',
        subscription_plan: 'Free Trial',
        total_invoices: 2,
        total_revenue: 450.00,
        created_at: '2024-03-15T10:00:00Z',
        last_login: '2024-03-22T16:45:00Z',
        is_active: true
    },
    {
        id: 5,
        email: 'admin@invoicesaas.com',
        full_name: 'Admin User',
        phone: '+1 (555) 999-9999',
        user_type: 'admin',
        email_verified: true,
        subscription_status: 'n/a',
        subscription_plan: 'Admin',
        total_invoices: 0,
        total_revenue: 0,
        created_at: '2024-01-01T10:00:00Z',
        last_login: '2024-03-25T10:00:00Z',
        is_active: true
    }
];

// Platform-wide analytics (for SaaS owner)
export const mockPlatformAnalytics = {
    total_users: 5,
    active_users: 5,
    total_revenue_all_time: 16818.63,
    monthly_recurring_revenue: 34.98, // MRR from subscriptions
    total_invoices_platform: 27,
    active_subscriptions: 2,
    trial_users: 2,
    growth_rate: 15.5, // percentage
    user_growth: [
        { month: '2024-01', count: 1 },
        { month: '2024-02', count: 3 },
        { month: '2024-03', count: 5 }
    ],
    revenue_by_month: [
        { month: '2024-01', amount: 1200.00 },
        { month: '2024-02', amount: 6850.00 },
        { month: '2024-03', amount: 8768.63 }
    ],
    subscription_breakdown: [
        { plan: 'Free Trial', count: 2, revenue: 0 },
        { plan: 'Basic', count: 1, revenue: 9.99 },
        { plan: 'Professional', count: 1, revenue: 24.99 },
        { plan: 'Enterprise', count: 0, revenue: 0 }
    ]
};

// Subscription plans (manageable by SaaS owner)
export const mockSubscriptionPlans = [
    {
        id: 1,
        name: 'Free Trial',
        price_monthly: 0,
        price_yearly: 0,
        max_invoices: null,
        max_clients: null,
        features: [
            '14-day free trial',
            'Unlimited invoices',
            'Unlimited clients',
            'PDF generation',
            'Email support'
        ],
        is_active: true,
        is_popular: false,
        sort_order: 1
    },
    {
        id: 2,
        name: 'Basic',
        price_monthly: 9.99,
        price_yearly: 99.00,
        max_invoices: 50,
        max_clients: 20,
        features: [
            'Up to 50 invoices/month',
            'Up to 20 clients',
            'PDF generation',
            'Email delivery',
            'Basic analytics',
            'Email support'
        ],
        is_active: true,
        is_popular: false,
        sort_order: 2
    },
    {
        id: 3,
        name: 'Professional',
        price_monthly: 24.99,
        price_yearly: 249.00,
        max_invoices: 200,
        max_clients: 100,
        features: [
            'Up to 200 invoices/month',
            'Up to 100 clients',
            'PDF generation',
            'Email delivery',
            'Advanced analytics',
            'Custom branding',
            'Priority support',
            'Recurring invoices'
        ],
        is_active: true,
        is_popular: true,
        sort_order: 3
    },
    {
        id: 4,
        name: 'Enterprise',
        price_monthly: 99.99,
        price_yearly: 999.00,
        max_invoices: null,
        max_clients: null,
        features: [
            'Unlimited invoices',
            'Unlimited clients',
            'PDF generation',
            'Email delivery',
            'Advanced analytics',
            'Custom branding',
            'Dedicated support',
            'Recurring invoices',
            'API access',
            'Multi-user accounts',
            'White-label option'
        ],
        is_active: true,
        is_popular: false,
        sort_order: 4
    }
];

// Recent platform activities
export const mockPlatformActivities = [
    {
        id: 1,
        user_name: 'Sarah Miller',
        action: 'created_invoice',
        description: 'Created invoice INV-2024-015 for $850.00',
        timestamp: '2024-03-25T10:30:00Z'
    },
    {
        id: 2,
        user_name: 'Mike Johnson',
        action: 'upgraded_subscription',
        description: 'Upgraded to Basic plan',
        timestamp: '2024-03-25T09:15:00Z'
    },
    {
        id: 3,
        user_name: 'Emily Davis',
        action: 'registered',
        description: 'New user registration',
        timestamp: '2024-03-25T08:45:00Z'
    },
    {
        id: 4,
        user_name: 'John Driver',
        action: 'sent_invoice',
        description: 'Sent invoice INV-2024-005',
        timestamp: '2024-03-24T16:20:00Z'
    },
    {
        id: 5,
        user_name: 'Sarah Miller',
        action: 'paid_invoice',
        description: 'Invoice INV-2024-012 marked as paid',
        timestamp: '2024-03-24T14:10:00Z'
    }
];

// Payment transactions (for SaaS owner)
export const mockPaymentTransactions = [
    {
        id: 1,
        user_name: 'Sarah Miller',
        plan: 'Professional',
        amount: 24.99,
        status: 'succeeded',
        payment_method: 'Visa •••• 4242',
        transaction_date: '2024-03-20T10:00:00Z',
        invoice_id: 'inv_1234567890'
    },
    {
        id: 2,
        user_name: 'Mike Johnson',
        plan: 'Basic',
        amount: 9.99,
        status: 'succeeded',
        payment_method: 'Mastercard •••• 5555',
        transaction_date: '2024-03-15T10:00:00Z',
        invoice_id: 'inv_0987654321'
    },
    {
        id: 3,
        user_name: 'John Driver',
        plan: 'Basic',
        amount: 9.99,
        status: 'failed',
        payment_method: 'Visa •••• 1234',
        transaction_date: '2024-03-10T10:00:00Z',
        invoice_id: 'inv_1122334455'
    }
];

// System settings (manageable by SaaS owner)
export const mockSystemSettings = {
    platform_name: 'InvoiceSaaS',
    support_email: 'support@invoicesaas.com',
    from_email: 'noreply@invoicesaas.com',
    trial_days: 14,
    allow_registration: true,
    require_email_verification: true,
    enable_2fa: false,
    max_file_size_mb: 5,
    allowed_file_types: ['jpg', 'jpeg', 'png', 'pdf'],
    default_currency: 'USD',
    default_tax_rate: 0,
    invoice_prefix: 'INV',
    enable_stripe: true,
    stripe_mode: 'test',
    maintenance_mode: false
};
