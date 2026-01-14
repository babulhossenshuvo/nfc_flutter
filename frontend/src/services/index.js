import api from './api';
import {
    mockAuthService,
    mockInvoiceService,
    mockClientService,
    mockAttachmentService
} from './mockService';

// Toggle between mock and real API
// Set to true for standalone demo, false for production with backend
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA !== 'false'; // Default to true

// Fallback to mock if API call fails (automatic fallback)
const withFallback = async (realFn, mockFn) => {
    if (USE_MOCK_DATA) {
        return mockFn();
    }

    try {
        return await realFn();
    } catch (error) {
        console.warn('API call failed, using mock data:', error.message);
        return mockFn();
    }
};

export const authService = {
    // Register new user
    register: async (userData) => {
        return withFallback(
            async () => {
                const response = await api.post('/auth/register', userData);
                return response.data;
            },
            () => mockAuthService.register(userData)
        );
    },

    // Login user
    login: async (credentials) => {
        return withFallback(
            async () => {
                const response = await api.post('/auth/login', credentials);
                return response.data;
            },
            () => mockAuthService.login(credentials)
        );
    },

    // Get current user profile
    getProfile: async () => {
        return withFallback(
            async () => {
                const response = await api.get('/auth/profile');
                return response.data;
            },
            () => mockAuthService.getProfile()
        );
    },

    // Update user profile
    updateProfile: async (userData) => {
        return withFallback(
            async () => {
                const response = await api.put('/auth/profile', userData);
                return response.data;
            },
            () => mockAuthService.updateProfile(userData)
        );
    },

    // Request password reset
    forgotPassword: async (email) => {
        return withFallback(
            async () => {
                const response = await api.post('/auth/forgot-password', { email });
                return response.data;
            },
            () => mockAuthService.forgotPassword(email)
        );
    },

    // Logout
    logout: async () => {
        return withFallback(
            async () => {
                const response = await api.post('/auth/logout');
                return response.data;
            },
            () => mockAuthService.logout()
        );
    }
};

export const invoiceService = {
    // Create invoice
    create: async (invoiceData) => {
        return withFallback(
            async () => {
                const response = await api.post('/invoices', invoiceData);
                return response.data;
            },
            () => mockInvoiceService.create(invoiceData)
        );
    },

    // Get all invoices
    getAll: async (params = {}) => {
        return withFallback(
            async () => {
                const response = await api.get('/invoices', { params });
                return response.data;
            },
            () => mockInvoiceService.getAll(params)
        );
    },

    // Get invoice by ID
    getById: async (id) => {
        return withFallback(
            async () => {
                const response = await api.get(`/invoices/${id}`);
                return response.data;
            },
            () => mockInvoiceService.getById(id)
        );
    },

    // Update invoice
    update: async (id, invoiceData) => {
        return withFallback(
            async () => {
                const response = await api.put(`/invoices/${id}`, invoiceData);
                return response.data;
            },
            () => mockInvoiceService.update(id, invoiceData)
        );
    },

    // Delete invoice
    delete: async (id) => {
        return withFallback(
            async () => {
                const response = await api.delete(`/invoices/${id}`);
                return response.data;
            },
            () => mockInvoiceService.delete(id)
        );
    },

    // Send invoice
    send: async (id) => {
        return withFallback(
            async () => {
                const response = await api.post(`/invoices/${id}/send`);
                return response.data;
            },
            () => mockInvoiceService.send(id)
        );
    },

    // Mark as paid
    markAsPaid: async (id) => {
        return withFallback(
            async () => {
                const response = await api.post(`/invoices/${id}/mark-paid`);
                return response.data;
            },
            () => mockInvoiceService.markAsPaid(id)
        );
    },

    // Get analytics
    getAnalytics: async () => {
        return withFallback(
            async () => {
                const response = await api.get('/invoices/analytics');
                return response.data;
            },
            () => mockInvoiceService.getAnalytics()
        );
    }
};

export const clientService = {
    // Create client
    create: async (clientData) => {
        return withFallback(
            async () => {
                const response = await api.post('/clients', clientData);
                return response.data;
            },
            () => mockClientService.create(clientData)
        );
    },

    // Get all clients
    getAll: async (params = {}) => {
        return withFallback(
            async () => {
                const response = await api.get('/clients', { params });
                return response.data;
            },
            () => mockClientService.getAll(params)
        );
    },

    // Get client by ID
    getById: async (id) => {
        return withFallback(
            async () => {
                const response = await api.get(`/clients/${id}`);
                return response.data;
            },
            () => mockClientService.getById(id)
        );
    },

    // Update client
    update: async (id, clientData) => {
        return withFallback(
            async () => {
                const response = await api.put(`/clients/${id}`, clientData);
                return response.data;
            },
            () => mockClientService.update(id, clientData)
        );
    },

    // Delete client
    delete: async (id) => {
        return withFallback(
            async () => {
                const response = await api.delete(`/clients/${id}`);
                return response.data;
            },
            () => mockClientService.delete(id)
        );
    }
};

export const attachmentService = {
    // Upload files
    upload: async (files) => {
        return withFallback(
            async () => {
                const formData = new FormData();
                files.forEach(file => {
                    formData.append('files', file);
                });

                const response = await api.post('/attachments/upload', formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
                return response.data;
            },
            () => mockAttachmentService.upload(files)
        );
    },

    // Attach to invoice
    attachToInvoice: async (invoiceId, files) => {
        return withFallback(
            async () => {
                const response = await api.post(`/attachments/${invoiceId}`, { files });
                return response.data;
            },
            () => mockAttachmentService.attachToInvoice(invoiceId, files)
        );
    },

    // Delete attachment
    delete: async (id) => {
        return withFallback(
            async () => {
                const response = await api.delete(`/attachments/${id}`);
                return response.data;
            },
            () => mockAttachmentService.delete(id)
        );
    }
};
