import { useForm } from 'react-hook-form';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { User, Mail, Phone, CreditCard } from 'lucide-react';
import { authService } from '../services';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

export default function Profile() {
    const queryClient = useQueryClient();
    const updateUser = useAuthStore((state) => state.updateUser);

    const { data, isLoading } = useQuery({
        queryKey: ['profile'],
        queryFn: authService.getProfile
    });

    const { register, handleSubmit, formState: { errors } } = useForm({
        values: data?.data?.user
    });

    const updateMutation = useMutation({
        mutationFn: authService.updateProfile,
        onSuccess: (response) => {
            toast.success('Profile updated successfully!');
            updateUser(response.data);
            queryClient.invalidateQueries(['profile']);
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        }
    });

    const onSubmit = (data) => {
        updateMutation.mutate(data);
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="spinner" />
            </div>
        );
    }

    const user = data?.data?.user;
    const subscription = data?.data?.subscription;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
                <p className="text-gray-600 mt-1">Manage your account information</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Form */}
                <div className="lg:col-span-2 space-y-6">
                    <form onSubmit={handleSubmit(onSubmit)} className="card">
                        <h2 className="text-lg font-semibold mb-4">Personal Information</h2>

                        <div className="space-y-4">
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <input
                                        {...register('full_name', { required: 'Full name is required' })}
                                        type="text"
                                        className={`input pl-10 ${errors.full_name ? 'input-error' : ''}`}
                                    />
                                </div>
                                {errors.full_name && <p className="form-error">{errors.full_name.message}</p>}
                            </div>

                            <div className="form-group">
                                <label className="form-label">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <input
                                        type="email"
                                        value={user?.email || ''}
                                        disabled
                                        className="input pl-10 bg-gray-50 cursor-not-allowed"
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <input
                                        {...register('phone')}
                                        type="tel"
                                        className="input pl-10"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>

                            {user?.user_type === 'driver' && (
                                <>
                                    <div className="form-group">
                                        <label className="form-label">Driver ID</label>
                                        <input
                                            {...register('driver_id_number')}
                                            type="text"
                                            className="input"
                                            placeholder="DRV-001"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">License Number</label>
                                        <input
                                            {...register('license_number')}
                                            type="text"
                                            className="input"
                                            placeholder="ABC123456"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="form-group">
                                            <label className="form-label">Bank Account</label>
                                            <input
                                                {...register('bank_account')}
                                                type="text"
                                                className="input"
                                                placeholder="************1234"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label className="form-label">Routing Number</label>
                                            <input
                                                {...register('bank_routing')}
                                                type="text"
                                                className="input"
                                                placeholder="123456789"
                                            />
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                type="submit"
                                disabled={updateMutation.isPending}
                                className="btn-primary"
                            >
                                {updateMutation.isPending ? (
                                    <>
                                        <span className="spinner" />
                                        Saving...
                                    </>
                                ) : (
                                    'Save Changes'
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Subscription Info */}
                <div className="lg:col-span-1">
                    <div className="card">
                        <h2 className="text-lg font-semibold mb-4">Subscription</h2>

                        {subscription ? (
                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm text-gray-600">Current Plan</p>
                                    <p className="text-lg font-semibold text-gray-900 mt-1">
                                        {subscription.plan_name}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-600">Status</p>
                                    <span className={`badge mt-1 ${subscription.status === 'active' ? 'badge-paid' :
                                            subscription.status === 'trial' ? 'badge-pending' :
                                                'badge-draft'
                                        }`}>
                                        {subscription.status}
                                    </span>
                                </div>

                                {subscription.status === 'trial' && subscription.trial_end && (
                                    <div>
                                        <p className="text-sm text-gray-600">Trial Ends</p>
                                        <p className="text-sm font-medium text-gray-900 mt-1">
                                            {new Date(subscription.trial_end).toLocaleDateString()}
                                        </p>
                                    </div>
                                )}

                                {subscription.price_monthly > 0 && (
                                    <div>
                                        <p className="text-sm text-gray-600">Price</p>
                                        <p className="text-lg font-semibold text-gray-900 mt-1">
                                            ${parseFloat(subscription.price_monthly).toFixed(2)}/month
                                        </p>
                                    </div>
                                )}

                                <button className="btn-outline w-full mt-4">
                                    <CreditCard className="h-4 w-4" />
                                    Manage Subscription
                                </button>
                            </div>
                        ) : (
                            <div className="text-center py-6">
                                <p className="text-gray-600 mb-4">No active subscription</p>
                                <button className="btn-primary">
                                    Choose a Plan
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Account Info */}
                    <div className="card mt-6">
                        <h2 className="text-lg font-semibold mb-4">Account</h2>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Account Type:</span>
                                <span className="font-medium capitalize">{user?.user_type}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Email Verified:</span>
                                <span className={user?.email_verified ? 'text-green-600' : 'text-red-600'}>
                                    {user?.email_verified ? '✓ Verified' : '✗ Not Verified'}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Member Since:</span>
                                <span className="font-medium">
                                    {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
