import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { clientService } from '../services';
import toast from 'react-hot-toast';

export default function ClientCreate() {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();

    const createMutation = useMutation({
        mutationFn: clientService.create,
        onSuccess: () => {
            toast.success('Client created successfully!');
            navigate('/clients');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to create client');
        }
    });

    const onSubmit = (data) => {
        createMutation.mutate(data);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="btn-outline">
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Add New Client</h1>
                    <p className="text-gray-600 mt-1">Fill in client information</p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Basic Information */}
                <div className="card">
                    <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-group">
                            <label className="form-label">Client Name *</label>
                            <input
                                {...register('name', { required: 'Client name is required' })}
                                type="text"
                                className={`input ${errors.name ? 'input-error' : ''}`}
                                placeholder="ABC Company Ltd."
                            />
                            {errors.name && <p className="form-error">{errors.name.message}</p>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Contact Person</label>
                            <input
                                {...register('contact_person')}
                                type="text"
                                className="input"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                {...register('email')}
                                type="email"
                                className="input"
                                placeholder="contact@company.com"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Billing Department Email</label>
                            <input
                                {...register('billing_department_email')}
                                type="email"
                                className="input"
                                placeholder="billing@company.com"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Phone</label>
                            <input
                                {...register('phone')}
                                type="tel"
                                className="input"
                                placeholder="+1 (555) 000-0000"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Client ID Number</label>
                            <input
                                {...register('client_id_number')}
                                type="text"
                                className="input"
                                placeholder="CLT-001"
                            />
                        </div>
                    </div>
                </div>

                {/* Address */}
                <div className="card">
                    <h2 className="text-lg font-semibold mb-4">Address</h2>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="form-group">
                            <label className="form-label">Street Address</label>
                            <input
                                {...register('address')}
                                type="text"
                                className="input"
                                placeholder="123 Main Street"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="form-group">
                                <label className="form-label">City</label>
                                <input
                                    {...register('city')}
                                    type="text"
                                    className="input"
                                    placeholder="New York"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">State</label>
                                <input
                                    {...register('state')}
                                    type="text"
                                    className="input"
                                    placeholder="NY"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">ZIP Code</label>
                                <input
                                    {...register('zip_code')}
                                    type="text"
                                    className="input"
                                    placeholder="10001"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Country</label>
                            <input
                                {...register('country')}
                                type="text"
                                className="input"
                                placeholder="USA"
                                defaultValue="USA"
                            />
                        </div>
                    </div>
                </div>

                {/* Billing Settings */}
                <div className="card">
                    <h2 className="text-lg font-semibold mb-4">Billing Settings</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-group">
                            <label className="form-label">Payment Terms</label>
                            <select {...register('billing_terms')} className="input">
                                <option value="Net 15">Net 15</option>
                                <option value="Net 30">Net 30</option>
                                <option value="Net 45">Net 45</option>
                                <option value="Net 60">Net 60</option>
                                <option value="Due on Receipt">Due on Receipt</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Default Tax Rate (%)</label>
                            <input
                                {...register('default_tax_rate')}
                                type="number"
                                step="0.01"
                                min="0"
                                max="100"
                                className="input"
                                placeholder="0.00"
                                defaultValue="0"
                            />
                        </div>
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
                            'Create Client'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
