import {
    mockUsers,
    mockClients,
    mockInvoices,
    mockInvoiceItems,
    mockSubscription,
    mockAnalytics,
    getNextInvoiceId,
    getNextClientId,
    getNextItemId
} from '../data/mockData';

// Simulated delay for realistic feel
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Authentication Service
export const mockAuthService = {
    register: async (userData) => {
        await delay();
        const user = {
            id: mockUsers[0].id,
            email: userData.email,
            full_name: userData.full_name,
            phone: userData.phone,
            user_type: 'driver',
            email_verified: false
        };

        return {
            success: true,
            message: 'Registration successful',
            data: {
                user,
                tokens: {
                    accessToken: 'mock-access-token-' + Date.now(),
                    refreshToken: 'mock-refresh-token-' + Date.now()
                }
            }
        };
    },

    login: async (credentials) => {
        await delay();
        return {
            success: true,
            message: 'Login successful',
            data: {
                user: mockUsers[0],
                tokens: {
                    accessToken: 'mock-access-token-' + Date.now(),
                    refreshToken: 'mock-refresh-token-' + Date.now()
                }
            }
        };
    },

    getProfile: async () => {
        await delay();
        return {
            success: true,
            data: {
                user: mockUsers[0],
                subscription: mockSubscription
            }
        };
    },

    updateProfile: async (userData) => {
        await delay();
        Object.assign(mockUsers[0], userData);
        return {
            success: true,
            message: 'Profile updated successfully',
            data: mockUsers[0]
        };
    },

    forgotPassword: async (email) => {
        await delay();
        return {
            success: true,
            message: 'If the email exists, a password reset link has been sent'
        };
    },

    logout: async () => {
        await delay();
        return {
            success: true,
            message: 'Logout successful'
        };
    }
};

// Mock Invoice Service
export const mockInvoiceService = {
    create: async (invoiceData) => {
        await delay(800);
        const newId = getNextInvoiceId();
        const year = new Date().getFullYear();
        const invoiceNumber = `INV-${year}-${String(newId).padStart(3, '0')}`;

        const client = mockClients.find(c => c.id === parseInt(invoiceData.client_id));

        const newInvoice = {
            id: newId,
            user_id: 1,
            client_id: invoiceData.client_id,
            client_name: client.name,
            client_email: client.billing_department_email || client.email,
            invoice_number: invoiceNumber,
            invoice_date: invoiceData.invoice_date,
            delivery_date: invoiceData.delivery_date,
            delivery_location: invoiceData.delivery_location,
            status: 'draft',
            subtotal: invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0),
            tax_amount: invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0) * (invoiceData.tax_rate / 100),
            discount_amount: invoiceData.discount_amount || 0,
            total_amount: 0,
            currency: 'USD',
            payment_terms: invoiceData.payment_terms,
            notes: invoiceData.notes || '',
            created_at: new Date().toISOString(),
            sent_at: null,
            paid_at: null
        };

        newInvoice.total_amount = newInvoice.subtotal + newInvoice.tax_amount - newInvoice.discount_amount;

        // Add to mock data
        mockInvoices.push(newInvoice);

        // Add items
        mockInvoiceItems[newId] = invoiceData.items.map((item, index) => ({
            id: getNextItemId(),
            description: item.description,
            quantity: item.quantity,
            rate: item.rate,
            subtotal: item.quantity * item.rate,
            tax_amount: (item.quantity * item.rate) * (invoiceData.tax_rate / 100)
        }));

        return {
            success: true,
            message: 'Invoice created successfully',
            data: {
                invoice_id: newId,
                invoice_number: invoiceNumber
            }
        };
    },

    getAll: async (params = {}) => {
        await delay();
        let filteredInvoices = [...mockInvoices];

        if (params.status) {
            filteredInvoices = filteredInvoices.filter(inv => inv.status === params.status);
        }

        if (params.client_id) {
            filteredInvoices = filteredInvoices.filter(inv => inv.client_id === parseInt(params.client_id));
        }

        if (params.search) {
            const searchLower = params.search.toLowerCase();
            filteredInvoices = filteredInvoices.filter(inv =>
                inv.invoice_number.toLowerCase().includes(searchLower) ||
                inv.client_name.toLowerCase().includes(searchLower)
            );
        }

        return {
            success: true,
            data: {
                invoices: filteredInvoices.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)),
                pagination: {
                    page: 1,
                    limit: 20,
                    total: filteredInvoices.length,
                    pages: 1
                }
            }
        };
    },

    getById: async (id) => {
        await delay();
        const invoice = mockInvoices.find(inv => inv.id === parseInt(id));
        const items = mockInvoiceItems[id] || [];
        const client = mockClients.find(c => c.id === invoice.client_id);

        return {
            success: true,
            data: {
                invoice: { ...invoice, ...client },
                items,
                attachments: []
            }
        };
    },

    update: async (id, invoiceData) => {
        await delay(800);
        const index = mockInvoices.findIndex(inv => inv.id === parseInt(id));
        if (index !== -1) {
            const updatedInvoice = {
                ...mockInvoices[index],
                ...invoiceData,
                subtotal: invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0),
                tax_amount: invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0) * (invoiceData.tax_rate / 100),
            };
            updatedInvoice.total_amount = updatedInvoice.subtotal + updatedInvoice.tax_amount - updatedInvoice.discount_amount;
            mockInvoices[index] = updatedInvoice;

            // Update items
            mockInvoiceItems[id] = invoiceData.items.map((item, idx) => ({
                id: idx + 1,
                description: item.description,
                quantity: item.quantity,
                rate: item.rate,
                subtotal: item.quantity * item.rate,
                tax_amount: (item.quantity * item.rate) * (invoiceData.tax_rate / 100)
            }));
        }

        return {
            success: true,
            message: 'Invoice updated successfully'
        };
    },

    delete: async (id) => {
        await delay();
        const index = mockInvoices.findIndex(inv => inv.id === parseInt(id));
        if (index !== -1) {
            mockInvoices.splice(index, 1);
        }
        return {
            success: true,
            message: 'Invoice deleted successfully'
        };
    },

    send: async (id) => {
        await delay(1000);
        const invoice = mockInvoices.find(inv => inv.id === parseInt(id));
        if (invoice) {
            invoice.status = 'sent';
            invoice.sent_at = new Date().toISOString();
        }
        return {
            success: true,
            message: 'Invoice sent successfully',
            data: {
                recipient: invoice.client_email
            }
        };
    },

    markAsPaid: async (id) => {
        await delay();
        const invoice = mockInvoices.find(inv => inv.id === parseInt(id));
        if (invoice) {
            invoice.status = 'paid';
            invoice.paid_at = new Date().toISOString();
        }
        return {
            success: true,
            message: 'Invoice marked as paid'
        };
    },

    getAnalytics: async () => {
        await delay();
        return {
            success: true,
            data: mockAnalytics
        };
    }
};

// Mock Client Service
export const mockClientService = {
    create: async (clientData) => {
        await delay(800);
        const newId = getNextClientId();
        const newClient = {
            id: newId,
            ...clientData,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };

        mockClients.push(newClient);

        return {
            success: true,
            message: 'Client created successfully',
            data: {
                client_id: newId
            }
        };
    },

    getAll: async (params = {}) => {
        await delay();
        let filteredClients = [...mockClients];

        if (params.search) {
            const searchLower = params.search.toLowerCase();
            filteredClients = filteredClients.filter(client =>
                client.name.toLowerCase().includes(searchLower) ||
                client.email?.toLowerCase().includes(searchLower) ||
                client.phone?.includes(params.search)
            );
        }

        if (params.is_active !== 'all') {
            const isActive = params.is_active === 'true';
            filteredClients = filteredClients.filter(client => client.is_active === isActive);
        }

        return {
            success: true,
            data: {
                clients: filteredClients.sort((a, b) => a.name.localeCompare(b.name))
            }
        };
    },

    getById: async (id) => {
        await delay();
        const client = mockClients.find(c => c.id === parseInt(id));
        const clientInvoices = mockInvoices.filter(inv => inv.client_id === parseInt(id));

        const stats = {
            total_invoices: clientInvoices.length,
            total_paid: clientInvoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.total_amount, 0),
            total_pending: clientInvoices.filter(inv => ['pending', 'sent'].includes(inv.status)).reduce((sum, inv) => sum + inv.total_amount, 0)
        };

        return {
            success: true,
            data: {
                client,
                statistics: stats
            }
        };
    },

    update: async (id, clientData) => {
        await delay(800);
        const index = mockClients.findIndex(c => c.id === parseInt(id));
        if (index !== -1) {
            mockClients[index] = {
                ...mockClients[index],
                ...clientData,
                updated_at: new Date().toISOString()
            };
        }
        return {
            success: true,
            message: 'Client updated successfully'
        };
    },

    delete: async (id) => {
        await delay();
        const index = mockClients.findIndex(c => c.id === parseInt(id));
        if (index !== -1) {
            mockClients.splice(index, 1);
        }
        return {
            success: true,
            message: 'Client deleted successfully'
        };
    }
};

// Mock Attachment Service
export const mockAttachmentService = {
    upload: async (files) => {
        await delay(1000);
        const uploadedFiles = Array.from(files).map((file, index) => ({
            file_name: `upload_${Date.now()}_${index}.${file.name.split('.').pop()}`,
            file_url: URL.createObjectURL(file),
            file_size: file.size,
            file_type: file.type,
            original_name: file.name
        }));

        return {
            success: true,
            message: 'Files uploaded successfully',
            data: {
                files: uploadedFiles
            }
        };
    },

    attachToInvoice: async (invoiceId, files) => {
        await delay();
        return {
            success: true,
            message: 'Attachments added to invoice'
        };
    },

    delete: async (id) => {
        await delay();
        return {
            success: true,
            message: 'Attachment deleted'
        };
    }
};
