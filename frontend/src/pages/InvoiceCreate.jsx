import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Plus, Trash2, ArrowLeft } from 'lucide-react';
import { invoiceService, clientService } from '../services';
import toast from 'react-hot-toast';

export default function InvoiceCreate() {
    const navigate = useNavigate();
    const { register, handleSubmit, control, watch, formState: { errors } } = useForm({
        defaultValues: {
            items: [{ description: '', quantity: 1, rate: 0 }],
            tax_rate: 0,
            discount_amount: 0
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'items'
    });

    const { data: clientsData } = useQuery({
        queryKey: ['clients'],
        queryFn: () => clientService.getAll({ is_active: 'true' })
    });

    const createMutation = useMutation({
        mutationFn: invoiceService.create,
        onSuccess: (response) => {
            toast.success('Invoice created successfully!');
            navigate(`/invoices/${response.data.invoice_id}`);
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to create invoice');
        }
    });

    const items = watch('items');
    const tax_rate = watch('tax_rate') || 0;
    const discount_amount = watch('discount_amount') || 0;

    const subtotal = items.reduce((sum, item) => {
        return sum + (parseFloat(item.quantity || 0) * parseFloat(item.rate || 0));
    }, 0);

    const taxAmount = subtotal * (parseFloat(tax_rate) / 100);
    const total = subtotal + taxAmount - parseFloat(discount_amount || 0);

    const onSubmit = (data) => {
        createMutation.mutate({
            ...data,
            invoice_date: data.invoice_date || new Date().toISOString().split('T')[0]
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="btn-outline">
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Create Invoice</h1>
                    <p className="text-gray-600 mt-1">Fill in the details below</p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Basic Info */}
                <div className="card">
                    <h2 className="text-lg font-semibold mb-4">Invoice Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-group">
                            <label className="form-label">Client *</label>
                            <select
                                {...register('client_id', { required: 'Client is required' })}
                                className={`input ${errors.client_id ? 'input-error' : ''}`}
                            >
                                <option value="">Select a client</option>
                                {clientsData?.data?.clients?.map((client) => (
                                    <option key={client.id} value={client.id}>
                                        {client.name}
                                    </option>
                                ))}
                            </select>
                            {errors.client_id && <p className="form-error">{errors.client_id.message}</p>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Invoice Date *</label>
                            <input
                                {...register('invoice_date', { required: 'Invoice date is required' })}
                                type="date"
                                className={`input ${errors.invoice_date ? 'input-error' : ''}`}
                                defaultValue={new Date().toISOString().split('T')[0]}
                            />
                            {errors.invoice_date && <p className="form-error">{errors.invoice_date.message}</p>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Delivery Date</label>
                            <input
                                {...register('delivery_date')}
                                type="date"
                                className="input"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Payment Terms</label>
                            <select {...register('payment_terms')} className="input">
                                <option value="Net 15">Net 15</option>
                                <option value="Net 30">Net 30</option>
                                <option value="Net 45">Net 45</option>
                                <option value="Net 60">Net 60</option>
                                <option value="Due on Receipt">Due on Receipt</option>
                            </select>
                        </div>

                        <div className="form-group md:col-span-2">
                            <label className="form-label">Delivery Location</label>
                            <input
                                {...register('delivery_location')}
                                type="text"
                                className="input"
                                placeholder="123 Main St, City, State"
                            />
                        </div>
                    </div>
                </div>

                {/* Line Items */}
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold">Line Items</h2>
                        <button
                            type="button"
                            onClick={() => append({ description: '', quantity: 1, rate: 0 })}
                            className="btn-outline"
                        >
                            <Plus className="h-4 w-4" />
                            Add Item
                        </button>
                    </div>

                    <div className="space-y-4">
                        {fields.map((field, index) => (
                            <div key={field.id} className="grid grid-cols-12 gap-4 items-start">
                                <div className="col-span-12 md:col-span-5">
                                    <input
                                        {...register(`items.${index}.description`, { required: true })}
                                        placeholder="Description"
                                        className="input"
                                    />
                                </div>
                                <div className="col-span-6 md:col-span-2">
                                    <input
                                        {...register(`items.${index}.quantity`, { required: true, min: 0 })}
                                        type="number"
                                        step="0.01"
                                        placeholder="Qty"
                                        className="input"
                                    />
                                </div>
                                <div className="col-span-6 md:col-span-3">
                                    <input
                                        {...register(`items.${index}.rate`, { required: true, min: 0 })}
                                        type="number"
                                        step="0.01"
                                        placeholder="Rate"
                                        className="input"
                                    />
                                </div>
                                <div className="col-span-10 md:col-span-1 flex items-center justify-end">
                                    <span className="text-sm font-medium">
                                        ${((parseFloat(items[index]?.quantity || 0) * parseFloat(items[index]?.rate || 0)).toFixed(2))}
                                    </span>
                                </div>
                                <div className="col-span-2 md:col-span-1">
                                    {fields.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => remove(index)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Totals */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="flex flex-col items-end space-y-2">
                            <div className="flex items-center gap-4 w-full max-w-sm">
                                <span className="text-sm text-gray-600">Subtotal:</span>
                                <span className="ml-auto font-medium">${subtotal.toFixed(2)}</span>
                            </div>

                            <div className="flex items-center gap-4 w-full max-w-sm">
                                <label className="text-sm text-gray-600">Tax (%):</label>
                                <input
                                    {...register('tax_rate')}
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    max="100"
                                    className="input w-24"
                                    placeholder="0"
                                />
                                <span className="ml-auto font-medium">${taxAmount.toFixed(2)}</span>
                            </div>

                            <div className="flex items-center gap-4 w-full max-w-sm">
                                <label className="text-sm text-gray-600">Discount:</label>
                                <input
                                    {...register('discount_amount')}
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    className="input w-24"
                                    placeholder="0"
                                />
                                <span className="ml-auto font-medium">-${parseFloat(discount_amount || 0).toFixed(2)}</span>
                            </div>

                            <div className="flex items-center gap-4 w-full max-w-sm pt-2 border-t border-gray-200">
                                <span className="text-lg font-semibold">Total:</span>
                                <span className="ml-auto text-2xl font-bold text-primary-600">
                                    ${total.toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Notes */}
                <div className="card">
                    <h2 className="text-lg font-semibold mb-4">Additional Information</h2>
                    <div className="form-group">
                        <label className="form-label">Notes</label>
                        <textarea
                            {...register('notes')}
                            rows="4"
                            className="input"
                            placeholder="Any additional notes or payment instructions..."
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4 justify-end">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="btn-outline"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={createMutation.isPending}
                        className="btn-primary"
                    >
                        {createMutation.isPending ? (
                            <>
                                <span className="spinner" />
                                Creating...
                            </>
                        ) : (
                            'Create Invoice'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
