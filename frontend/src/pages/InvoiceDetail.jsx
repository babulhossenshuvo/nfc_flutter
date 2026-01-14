import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Send, Check, Trash2, Download } from 'lucide-react';
import { invoiceService } from '../services';
import toast from 'react-hot-toast';

export default function InvoiceDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['invoice', id],
        queryFn: () => invoiceService.getById(id)
    });

    const sendMutation = useMutation({
        mutationFn: () => invoiceService.send(id),
        onSuccess: () => {
            toast.success('Invoice sent successfully!');
            queryClient.invalidateQueries(['invoice', id]);
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to send invoice');
        }
    });

    const markPaidMutation = useMutation({
        mutationFn: () => invoiceService.markAsPaid(id),
        onSuccess: () => {
            toast.success('Invoice marked as paid!');
            queryClient.invalidateQueries(['invoice', id]);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: () => invoiceService.delete(id),
        onSuccess: () => {
            toast.success('Invoice deleted');
            navigate('/invoices');
        }
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="spinner" />
            </div>
        );
    }

    const invoice = data?.data?.invoice;
    const items = data?.data?.items || [];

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
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="btn-outline">
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Invoice {invoice?.invoice_number}
                        </h1>
                        <p className="text-gray-600 mt-1">
                            <span className={getStatusBadge(invoice?.status)}>
                                {invoice?.status}
                            </span>
                        </p>
                    </div>
                </div>

                <div className="flex gap-2">
                    {invoice?.status === 'draft' && (
                        <>
                            <button
                                onClick={() => sendMutation.mutate()}
                                disabled={sendMutation.isPending}
                                className="btn-primary"
                            >
                                <Send className="h-4 w-4" />
                                Send Invoice
                            </button>
                            <button
                                onClick={() => deleteMutation.mutate()}
                                className="btn-danger"
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </>
                    )}

                    {(invoice?.status === 'sent' || invoice?.status === 'pending') && (
                        <button
                            onClick={() => markPaidMutation.mutate()}
                            disabled={markPaidMutation.isPending}
                            className="btn-success"
                        >
                            <Check className="h-4 w-4" />
                            Mark as Paid
                        </button>
                    )}
                </div>
            </div>

            {/* Invoice Details */}
            <div className="card">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* From */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">From</h3>
                        <p className="text-gray-900">Your Company</p>
                    </div>

                    {/* Bill To */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">Bill To</h3>
                        <p className="text-gray-900 font-medium">{invoice?.client_name}</p>
                        {invoice?.address && <p className="text-gray-600 text-sm mt-1">{invoice.address}</p>}
                        {invoice?.city && (
                            <p className="text-gray-600 text-sm">
                                {invoice.city}, {invoice.state} {invoice.zip_code}
                            </p>
                        )}
                        {invoice?.client_email && (
                            <p className="text-gray-600 text-sm mt-1">{invoice.client_email}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
                    <div>
                        <p className="text-sm text-gray-600">Invoice Date</p>
                        <p className="font-medium">{new Date(invoice?.invoice_date).toLocaleDateString()}</p>
                    </div>
                    {invoice?.delivery_date && (
                        <div>
                            <p className="text-sm text-gray-600">Delivery Date</p>
                            <p className="font-medium">{new Date(invoice.delivery_date).toLocaleDateString()}</p>
                        </div>
                    )}
                    <div>
                        <p className="text-sm text-gray-600">Payment Terms</p>
                        <p className="font-medium">{invoice?.payment_terms}</p>
                    </div>
                </div>

                {/* Line Items */}
                <div className="overflow-x-auto mb-8">
                    <table className="table">
                        <thead className="thead">
                            <tr>
                                <th className="th">Description</th>
                                <th className="th text-right">Qty</th>
                                <th className="th text-right">Rate</th>
                                <th className="th text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item, index) => (
                                <tr key={index} className="tr">
                                    <td className="td">{item.description}</td>
                                    <td className="td text-right">{item.quantity}</td>
                                    <td className="td text-right">${parseFloat(item.rate).toFixed(2)}</td>
                                    <td className="td text-right font-medium">${parseFloat(item.subtotal).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Totals */}
                <div className="flex justify-end">
                    <div className="w-full max-w-sm space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Subtotal:</span>
                            <span className="font-medium">${parseFloat(invoice?.subtotal || 0).toFixed(2)}</span>
                        </div>
                        {invoice?.tax_amount > 0 && (
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Tax:</span>
                                <span className="font-medium">${parseFloat(invoice.tax_amount).toFixed(2)}</span>
                            </div>
                        )}
                        {invoice?.discount_amount > 0 && (
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Discount:</span>
                                <span className="font-medium">-${parseFloat(invoice.discount_amount).toFixed(2)}</span>
                            </div>
                        )}
                        <div className="flex justify-between pt-2 border-t border-gray-200">
                            <span className="text-lg font-semibold">Total:</span>
                            <span className="text-2xl font-bold text-primary-600">
                                ${parseFloat(invoice?.total_amount || 0).toFixed(2)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Notes */}
                {invoice?.notes && (
                    <div className="mt-8 pt-8 border-t border-gray-200">
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">Notes</h3>
                        <p className="text-gray-600 text-sm whitespace-pre-wrap">{invoice.notes}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
