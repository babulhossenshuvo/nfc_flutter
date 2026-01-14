import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Plus, Search, Filter } from 'lucide-react';
import { invoiceService } from '../services';
import { useState } from 'react';

export default function InvoiceList() {
    const [filters, setFilters] = useState({ status: '', search: '' });

    const { data, isLoading } = useQuery({
        queryKey: ['invoices', filters],
        queryFn: () => invoiceService.getAll(filters)
    });

    const getStatusBadge = (status) => {
        const badges = {
            draft: 'badge-draft',
            pending: 'badge-pending',
            sent: 'badge-sent',
            paid: 'badge-paid',
            overdue: 'badge-overdue'
        };
        return badges[status] || 'badge-draft';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
                    <p className="text-gray-600 mt-1">Manage all your invoices</p>
                </div>
                <Link to="/invoices/create" className="btn-primary">
                    <Plus className="h-5 w-5" />
                    Create Invoice
                </Link>
            </div>

            {/* Filters */}
            <div className="card">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search invoices..."
                                className="input pl-10"
                                value={filters.search}
                                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                            />
                        </div>
                    </div>
                    <select
                        className="input"
                        value={filters.status}
                        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    >
                        <option value="">All Status</option>
                        <option value="draft">Draft</option>
                        <option value="pending">Pending</option>
                        <option value="sent">Sent</option>
                        <option value="paid">Paid</option>
                        <option value="overdue">Overdue</option>
                    </select>
                </div>
            </div>

            {/* Invoice List */}
            <div className="card overflow-hidden p-0">
                {isLoading ? (
                    <div className="p-12 text-center">
                        <div className="spinner mx-auto mb-4" />
                        <p className="text-gray-600">Loading invoices...</p>
                    </div>
                ) : data?.data?.invoices?.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="table">
                            <thead className="thead">
                                <tr>
                                    <th className="th">Invoice #</th>
                                    <th className="th">Client</th>
                                    <th className="th">Date</th>
                                    <th className="th">Amount</th>
                                    <th className="th">Status</th>
                                    <th className="th">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.data.invoices.map((invoice) => (
                                    <tr key={invoice.id} className="tr">
                                        <td className="td font-medium">{invoice.invoice_number}</td>
                                        <td className="td">{invoice.client_name}</td>
                                        <td className="td">{new Date(invoice.invoice_date).toLocaleDateString()}</td>
                                        <td className="td font-semibold">${parseFloat(invoice.total_amount).toFixed(2)}</td>
                                        <td className="td">
                                            <span className={getStatusBadge(invoice.status)}>
                                                {invoice.status}
                                            </span>
                                        </td>
                                        <td className="td">
                                            <Link
                                                to={`/invoices/${invoice.id}`}
                                                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                                            >
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-12 text-center">
                        <p className="text-gray-600 mb-4">No invoices found</p>
                        <Link to="/invoices/create" className="btn-primary inline-flex">
                            <Plus className="h-5 w-5" />
                            Create your first invoice
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
