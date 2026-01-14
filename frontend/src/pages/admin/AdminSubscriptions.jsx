import { mockSubscriptionPlans, mockPlatformAnalytics } from '../../data/mockAdminData';
import { Check, DollarSign, Users, TrendingUp } from 'lucide-react';

export default function AdminSubscriptions() {
    const analytics = mockPlatformAnalytics;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Subscription Management</h1>
                <p className="text-gray-600 mt-1">Manage pricing plans and billing</p>
            </div>

            {/* Revenue Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="card">
                    <div className="flex items-center gap-3">
                        <div className="bg-green-100 p-3 rounded-lg">
                            <DollarSign className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Monthly Recurring Revenue</p>
                            <p className="text-2xl font-bold text-gray-900">
                                ${analytics.monthly_recurring_revenue.toFixed(2)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-3 rounded-lg">
                            <Users className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Active Subscriptions</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {analytics.active_subscriptions}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple-100 p-3 rounded-lg">
                            <TrendingUp className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Growth Rate</p>
                            <p className="text-2xl font-bold text-gray-900">
                                +{analytics.growth_rate}%
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Subscription Plans */}
            <div>
                <h2 className="text-lg font-semibold mb-4">Pricing Plans</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {mockSubscriptionPlans.map((plan) => (
                        <div
                            key={plan.id}
                            className={`card relative ${plan.is_popular
                                    ? 'border-2 border-primary-500 shadow-lg'
                                    : ''
                                }`}
                        >
                            {plan.is_popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <span className="badge bg-primary-600 text-white px-3 py-1">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold text-gray-900">
                                        ${plan.price_monthly}
                                    </span>
                                    <span className="text-gray-600">/month</span>
                                </div>
                                {plan.price_yearly > 0 && (
                                    <p className="text-sm text-gray-500 mt-2">
                                        or ${plan.price_yearly}/year (save 2 months)
                                    </p>
                                )}
                            </div>

                            <ul className="space-y-3 mb-6">
                                {plan.features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-sm text-gray-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="space-y-2 pt-6 border-t border-gray-200">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Subscribers:</span>
                                    <span className="font-semibold">
                                        {analytics.subscription_breakdown.find(s => s.plan === plan.name)?.count || 0}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Revenue:</span>
                                    <span className="font-semibold text-green-600">
                                        ${analytics.subscription_breakdown.find(s => s.plan === plan.name)?.revenue.toFixed(2) || '0.00'}/mo
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4 space-y-2">
                                <button className="btn-outline w-full">
                                    Edit Plan
                                </button>
                                <button
                                    className={`w-full px-4 py-2 text-sm font-medium rounded-lg transition-colors ${plan.is_active
                                            ? 'bg-red-50 text-red-700 hover:bg-red-100'
                                            : 'bg-green-50 text-green-700 hover:bg-green-100'
                                        }`}
                                >
                                    {plan.is_active ? 'Deactivate' : 'Activate'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Subscription Breakdown */}
            <div className="card">
                <h2 className="text-lg font-semibold mb-4">Subscription Distribution</h2>
                <div className="space-y-4">
                    {analytics.subscription_breakdown.map((sub, index) => (
                        <div key={index}>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-medium text-gray-900">{sub.plan}</span>
                                <div className="flex items-center gap-4">
                                    <span className="text-gray-600">{sub.count} users</span>
                                    <span className="font-semibold text-green-600">
                                        ${sub.revenue.toFixed(2)}/mo
                                    </span>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                                    style={{ width: `${(sub.count / analytics.total_users) * 100}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
