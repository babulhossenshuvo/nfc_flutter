import { Link } from 'react-router-dom';
import {
    Users,
    DollarSign,
    FileText,
    TrendingUp,
    Activity,
    CreditCard,
    UserCheck,
    AlertCircle
} from 'lucide-react';
import { mockPlatformAnalytics, mockPlatformActivities } from '../../data/mockAdminData';

export default function AdminDashboard() {
    const analytics = mockPlatformAnalytics;
    const activities = mockPlatformActivities;

    const stats = [
        {
            name: 'Total Users',
            value: analytics.total_users,
            change: '+12%',
            icon: Users,
            color: 'bg-blue-500',
            trend: 'up'
        },
        {
            name: 'Monthly Revenue (MRR)',
            value: `$${analytics.monthly_recurring_revenue.toFixed(2)}`,
            change: '+23%',
            icon: DollarSign,
            color: 'bg-green-500',
            trend: 'up'
        },
        {
            name: 'Total Invoices',
            value: analytics.total_invoices_platform,
            change: '+8%',
            icon: FileText,
            color: 'bg-purple-500',
            trend: 'up'
        },
        {
            name: 'Active Subscriptions',
            value: analytics.active_subscriptions,
            change: '+15%',
            icon: CreditCard,
            color: 'bg-yellow-500',
            trend: 'up'
        }
    ];

    const getActionIcon = (action) => {
        switch (action) {
            case 'created_invoice': return <FileText className="h-4 w-4" />;
            case 'upgraded_subscription': return <TrendingUp className="h-4 w-4" />;
            case 'registered': return <UserCheck className="h-4 w-4" />;
            case 'sent_invoice': return <Activity className="h-4 w-4" />;
            case 'paid_invoice': return <DollarSign className="h-4 w-4" />;
            default: return <AlertCircle className="h-4 w-4" />;
        }
    };

    const getActionColor = (action) => {
        switch (action) {
            case 'created_invoice': return 'bg-blue-100 text-blue-700';
            case 'upgraded_subscription': return 'bg-green-100 text-green-700';
            case 'registered': return 'bg-purple-100 text-purple-700';
            case 'sent_invoice': return 'bg-yellow-100 text-yellow-700';
            case 'paid_invoice': return 'bg-green-100 text-green-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">SaaS Admin Dashboard</h1>
                <p className="text-gray-600 mt-1">Platform overview and management</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="card-hover">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">{stat.name}</p>
                                <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                                <p className={`text-xs mt-1 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {stat.change} from last month
                                </p>
                            </div>
                            <div className={`${stat.color} p-3 rounded-lg`}>
                                <stat.icon className="h-6 w-6 text-white" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="card">
                <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        to="/admin/users"
                        className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
                    >
                        <Users className="h-8 w-8 text-gray-400 group-hover:text-primary-600 mb-2" />
                        <h3 className="font-semibold text-gray-900">Manage Users</h3>
                        <p className="text-sm text-gray-600 mt-1">View and manage all platform users</p>
                    </Link>

                    <Link
                        to="/admin/subscriptions"
                        className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
                    >
                        <CreditCard className="h-8 w-8 text-gray-400 group-hover:text-primary-600 mb-2" />
                        <h3 className="font-semibold text-gray-900">Subscriptions</h3>
                        <p className="text-sm text-gray-600 mt-1">Manage plans and billing</p>
                    </Link>

                    <Link
                        to="/admin/settings"
                        className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
                    >
                        <Activity className="h-8 w-8 text-gray-400 group-hover:text-primary-600 mb-2" />
                        <h3 className="font-semibold text-gray-900">System Settings</h3>
                        <p className="text-sm text-gray-600 mt-1">Configure platform settings</p>
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Chart */}
                <div className="card">
                    <h2 className="text-lg font-semibold mb-4">Revenue Trend</h2>
                    <div className="space-y-4">
                        {analytics.revenue_by_month.map((item, index) => (
                            <div key={index}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600">{item.month}</span>
                                    <span className="font-semibold">${item.amount.toFixed(2)}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                                        style={{ width: `${(item.amount / 10000) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activities */}
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold">Recent Activities</h2>
                        <Link to="/admin/activities" className="text-sm text-primary-600 hover:text-primary-700">
                            View all →
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {activities.slice(0, 5).map((activity) => (
                            <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                <div className={`${getActionColor(activity.action)} p-2 rounded-lg`}>
                                    {getActionIcon(activity.action)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900">{activity.user_name}</p>
                                    <p className="text-sm text-gray-600">{activity.description}</p>
                                    <p className="text-xs text-gray-400 mt-1">
                                        {new Date(activity.timestamp).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Subscription Breakdown */}
            <div className="card">
                <h2 className="text-lg font-semibold mb-4">Subscription Distribution</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {analytics.subscription_breakdown.map((sub, index) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600">{sub.plan}</p>
                            <p className="text-2xl font-bold text-gray-900 mt-2">{sub.count}</p>
                            <p className="text-sm text-green-600 mt-1">
                                ${sub.revenue.toFixed(2)}/mo
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
