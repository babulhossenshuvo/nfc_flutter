// Mock Data for Standalone Frontend Demo

export const mockUsers = [
    {
        id: 1,
        email: 'john.driver@example.com',
        full_name: 'John Driver',
        phone: '+1 (555) 123-4567',
        user_type: 'driver',
        email_verified: true,
        profile_photo_url: null,
        driver_id_number: 'DRV-2024-001',
        license_number: 'DL123456789',
        created_at: '2024-01-15T10:00:00Z'
    }
];

export const mockClients = [
    {
        id: 1,
        name: 'TechCorp Solutions Inc.',
        contact_person: 'Sarah Johnson',
        email: 'sarah@techcorp.com',
        billing_department_email: 'billing@techcorp.com',
        phone: '+1 (555) 234-5678',
        address: '123 Tech Street',
        city: 'San Francisco',
        state: 'CA',
        zip_code: '94102',
        country: 'USA',
        client_id_number: 'CLT-001',
        billing_terms: 'Net 30',
        default_tax_rate: 8.5,
        is_active: true,
        created_at: '2024-02-01T10:00:00Z'
    },
    {
        id: 2,
        name: 'Global Logistics LLC',
        contact_person: 'Michael Chen',
        email: 'michael@globallogistics.com',
        billing_department_email: 'accounts@globallogistics.com',
        phone: '+1 (555) 345-6789',
        address: '456 Commerce Ave',
        city: 'Los Angeles',
        state: 'CA',
        zip_code: '90001',
        country: 'USA',
        client_id_number: 'CLT-002',
        billing_terms: 'Net 15',
        default_tax_rate: 9.5,
        is_active: true,
        created_at: '2024-02-10T10:00:00Z'
    },
    {
        id: 3,
        name: 'Metro Retail Group',
        contact_person: 'Emily Davis',
        email: 'emily@metroretail.com',
        billing_department_email: 'billing@metroretail.com',
        phone: '+1 (555) 456-7890',
        address: '789 Retail Blvd',
        city: 'New York',
        state: 'NY',
        zip_code: '10001',
        country: 'USA',
        client_id_number: 'CLT-003',
        billing_terms: 'Net 30',
        default_tax_rate: 8.875,
        is_active: true,
        created_at: '2024-02-15T10:00:00Z'
    },
    {
        id: 4,
        name: 'Fresh Foods Distribution',
        contact_person: 'David Martinez',
        email: 'david@freshfoods.com',
        billing_department_email: 'ap@freshfoods.com',
        phone: '+1 (555) 567-8901',
        address: '321 Market Street',
        city: 'Chicago',
        state: 'IL',
        zip_code: '60601',
        country: 'USA',
        client_id_number: 'CLT-004',
        billing_terms: 'Net 45',
        default_tax_rate: 10.25,
        is_active: true,
        created_at: '2024-03-01T10:00:00Z'
    }
];

export const mockInvoices = [
    {
        id: 1,
        user_id: 1,
        client_id: 1,
        client_name: 'TechCorp Solutions Inc.',
        client_email: 'billing@techcorp.com',
        invoice_number: 'INV-2024-001',
        invoice_date: '2024-03-15',
        delivery_date: '2024-03-15',
        delivery_location: '123 Tech Street, San Francisco, CA',
        status: 'paid',
        subtotal: 500.00,
        tax_amount: 42.50,
        discount_amount: 0,
        total_amount: 542.50,
        currency: 'USD',
        payment_terms: 'Net 30',
        notes: 'Thank you for your business!',
        created_at: '2024-03-15T10:00:00Z',
        sent_at: '2024-03-15T10:30:00Z',
        paid_at: '2024-03-20T14:00:00Z'
    },
    {
        id: 2,
        user_id: 1,
        client_id: 2,
        client_name: 'Global Logistics LLC',
        client_email: 'accounts@globallogistics.com',
        invoice_number: 'INV-2024-002',
        invoice_date: '2024-03-18',
        delivery_date: '2024-03-18',
        delivery_location: '456 Commerce Ave, Los Angeles, CA',
        status: 'sent',
        subtotal: 750.00,
        tax_amount: 71.25,
        discount_amount: 50.00,
        total_amount: 771.25,
        currency: 'USD',
        payment_terms: 'Net 15',
        notes: 'Urgent delivery completed on time.',
        created_at: '2024-03-18T10:00:00Z',
        sent_at: '2024-03-18T11:00:00Z',
        paid_at: null
    },
    {
        id: 3,
        user_id: 1,
        client_id: 3,
        client_name: 'Metro Retail Group',
        client_email: 'billing@metroretail.com',
        invoice_number: 'INV-2024-003',
        invoice_date: '2024-03-20',
        delivery_date: '2024-03-20',
        delivery_location: '789 Retail Blvd, New York, NY',
        status: 'sent',
        subtotal: 1200.00,
        tax_amount: 106.50,
        discount_amount: 0,
        total_amount: 1306.50,
        currency: 'USD',
        payment_terms: 'Net 30',
        notes: 'Multiple deliveries completed successfully.',
        created_at: '2024-03-20T10:00:00Z',
        sent_at: '2024-03-20T15:00:00Z',
        paid_at: null
    },
    {
        id: 4,
        user_id: 1,
        client_id: 4,
        client_name: 'Fresh Foods Distribution',
        client_email: 'ap@freshfoods.com',
        invoice_number: 'INV-2024-004',
        invoice_date: '2024-03-22',
        delivery_date: '2024-03-22',
        delivery_location: '321 Market Street, Chicago, IL',
        status: 'pending',
        subtotal: 950.00,
        tax_amount: 97.38,
        discount_amount: 100.00,
        total_amount: 947.38,
        currency: 'USD',
        payment_terms: 'Net 45',
        notes: 'Refrigerated items handled with care.',
        created_at: '2024-03-22T10:00:00Z',
        sent_at: null,
        paid_at: null
    },
    {
        id: 5,
        user_id: 1,
        client_id: 1,
        client_name: 'TechCorp Solutions Inc.',
        client_email: 'billing@techcorp.com',
        invoice_number: 'INV-2024-005',
        invoice_date: '2024-03-25',
        delivery_date: null,
        delivery_location: '123 Tech Street, San Francisco, CA',
        status: 'draft',
        subtotal: 600.00,
        tax_amount: 51.00,
        discount_amount: 0,
        total_amount: 651.00,
        currency: 'USD',
        payment_terms: 'Net 30',
        notes: '',
        created_at: '2024-03-25T10:00:00Z',
        sent_at: null,
        paid_at: null
    }
];

export const mockInvoiceItems = {
    1: [
        { id: 1, description: 'Delivery Service - Zone A', quantity: 10, rate: 50.00, subtotal: 500.00, tax_amount: 42.50 }
    ],
    2: [
        { id: 2, description: 'Express Delivery - Downtown', quantity: 5, rate: 80.00, subtotal: 400.00, tax_amount: 38.00 },
        { id: 3, description: 'Same-Day Delivery Premium', quantity: 7, rate: 50.00, subtotal: 350.00, tax_amount: 33.25 }
    ],
    3: [
        { id: 4, description: 'Bulk Delivery Service', quantity: 20, rate: 45.00, subtotal: 900.00, tax_amount: 79.88 },
        { id: 5, description: 'Weekend Delivery Surcharge', quantity: 6, rate: 50.00, subtotal: 300.00, tax_amount: 26.63 }
    ],
    4: [
        { id: 6, description: 'Refrigerated Transport', quantity: 10, rate: 75.00, subtotal: 750.00, tax_amount: 76.88 },
        { id: 7, description: 'Standard Delivery', quantity: 4, rate: 50.00, subtotal: 200.00, tax_amount: 20.50 }
    ],
    5: [
        { id: 8, description: 'Regular Delivery Service', quantity: 12, rate: 50.00, subtotal: 600.00, tax_amount: 51.00 }
    ]
};

export const mockSubscription = {
    id: 1,
    user_id: 1,
    plan_id: 1,
    plan_name: 'Free Trial',
    status: 'trial',
    price_monthly: 0.00,
    trial_start: '2024-01-15T10:00:00Z',
    trial_end: '2024-01-29T10:00:00Z',
    current_period_start: '2024-01-15T10:00:00Z',
    current_period_end: '2024-01-29T10:00:00Z'
};

export const mockAnalytics = {
    total_invoices: 5,
    total_amount: 4218.63,
    status_breakdown: [
        { status: 'draft', count: 1, amount: 651.00 },
        { status: 'pending', count: 1, amount: 947.38 },
        { status: 'sent', count: 2, amount: 2077.75 },
        { status: 'paid', count: 1, amount: 542.50 }
    ],
    monthly_trend: [
        { month: '2024-03', count: 5, amount: 4218.63 },
        { month: '2024-02', count: 3, amount: 2850.00 },
        { month: '2024-01', count: 2, amount: 1200.00 }
    ]
};

// Utility to generate new IDs
let nextInvoiceId = 6;
let nextClientId = 5;
let nextItemId = 9;

export const getNextInvoiceId = () => nextInvoiceId++;
export const getNextClientId = () => nextClientId++;
export const getNextItemId = () => nextItemId++;
