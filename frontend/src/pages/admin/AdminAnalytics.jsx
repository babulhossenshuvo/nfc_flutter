import { mockPlatformAnalytics } from '../../data/mockAdminData';
import {
    Users,
    DollarSign,
    TrendingUp,
    CreditCard,
    Activity,
    ArrowUpRight,
    ArrowDownRight,
    Calendar
} from 'lucide-react';

export default function AdminAnalytics() {
    const {
        revenue_by_month,
        user_growth,
        subscription_breakdown,
        total_revenue_all_time,
        monthly_recurring_revenue,
        growth_rate
    } = mockPlatformAnalytics;

    // Helper to calculate max for chart scaling
    const maxRevenue = Math.max(...revenue_by_month.map(d => d.amount)) * 1.2;
    const maxUsers = Math.max(...user_growth.map(d => d.count)) * 1.2;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Platform Analytics</h1>
                <p className="text-gray-600 mt-1">Detailed insights into growth and revenue performance.</p>
            </div>

            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="card border-l-4 border-l-primary-600">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Lifetime Revenue</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">
                                ${total_revenue_all_time.toLocaleString()}
                            </h3>
                        </div>
                        <div className="p-2 bg-primary-100 rounded-lg">
                            <DollarSign className="h-5 w-5 text-primary-600" />
                        </div>
                    </div>
                </div>

                <div className="card border-l-4 border-l-green-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Monthly Recurring (MRR)</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">
                                ${monthly_recurring_revenue.toLocaleString()}
                            </h3>
                        </div>
                        <div className="p-2 bg-green-100 rounded-lg">
                            <TrendingUp className="h-5 w-5 text-green-600" />
                        </div>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-green-600">
                        <ArrowUpRight className="h-4 w-4 mr-1" />
                        <span>{growth_rate}% from last month</span>
                    </div>
                </div>

                <div className="card border-l-4 border-l-blue-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Active Subscriptions</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">
                                {mockPlatformAnalytics.active_subscriptions}
                            </h3>
                        </div>
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <CreditCard className="h-5 w-5 text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="card border-l-4 border-l-purple-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Users</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">
                                {mockPlatformAnalytics.total_users}
                            </h3>
                        </div>
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <Users className="h-5 w-5 text-purple-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Revenue Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">Revenue Trends (YTD)</h2>
                        <select className="border-gray-300 rounded-md text-sm">
                            <option>Last 3 Months</option>
                            <option>Last 6 Months</option>
                            <option>Last Year</option>
                        </select>
                    </div>

                    {/* CSS Bar Chart */}
                    <div className="relative h-64 flex items-end justify-between px-4 pb-6 border-b border-gray-100">
                        {revenue_by_month.map((data) => (
                            <div key={data.month} className="flex flex-col items-center w-full group">
                                <div className="absolute top-0 opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-xs rounded py-1 px-2 transition-opacity">
                                    ${data.amount}
                                </div>
                                <div
                                    className="w-12 bg-primary-600 rounded-t-sm hover:bg-primary-700 transition-all duration-300 relative group"
                                    style={{ height: `${(data.amount / maxRevenue) * 100}%` }}
                                ></div>
                                <span className="text-xs text-gray-500 mt-2">{data.month}</span>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                        <div>
                            <p className="text-xs text-gray-500">Lowest</p>
                            <p className="font-semibold text-gray-900">$1,200</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Average</p>
                            <p className="font-semibold text-gray-900">$5,606</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Highest</p>
                            <p className="font-semibold text-gray-900">$8,768</p>
                        </div>
                    </div>
                </div>

                {/* User Growth Chart (Simulated Line Chart) */}
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">User Growth</h2>
                        <div className="p-1 bg-gray-100 rounded-lg flex text-xs font-medium">
                            <button className="px-3 py-1 bg-white shadow rounded-md">Users</button>
                            <button className="px-3 py-1 text-gray-500">Revenue</button>
                        </div>
                    </div>

                    <div className="relative h-64 flex items-end justify-between px-4 pb-6 border-b border-gray-100">
                        {user_growth.map((data) => (
                            <div key={data.month} className="flex flex-col items-center w-full">
                                <div
                                    className="w-12 bg-purple-500 rounded-t-sm hover:bg-purple-600 transition-all duration-300 opacity-80"
                                    style={{ height: `${(data.count / maxUsers) * 100}%` }}
                                ></div>
                                <span className="text-xs text-gray-500 mt-2">{data.month}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4">
                        <h3 className="text-sm font-medium text-gray-700 mb-3">Subscription Distribution</h3>
                        <div className="space-y-4">
                            {subscription_breakdown.map((plan) => (
                                <div key={plan.plan}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-600">{plan.plan}</span>
                                        <span className="font-medium text-gray-900">{plan.count} users</span>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-2">
                                        <div
                                            className="bg-primary-500 h-2 rounded-full"
                                            style={{ width: `${(plan.count / 5) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Performance Activity Heatmap Placeholder style */}
            <div className="card">
                <h2 className="text-lg font-semibold mb-4">System Performance</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-3 mb-2">
                            <Activity className="h-5 w-5 text-green-600" />
                            <span className="font-medium text-gray-900">API Latency</span>
                        </div>
                        <p className="text-2xl font-bold text-gray-900">45ms</p>
                        <p className="text-xs text-green-600 mt-1">Optimal performance</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-3 mb-2">
                            <Users className="h-5 w-5 text-blue-600" />
                            <span className="font-medium text-gray-900">Concurrent Users</span>
                        </div>
                        <p className="text-2xl font-bold text-gray-900">3</p>
                        <p className="text-xs text-gray-500 mt-1">Normal load</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-3 mb-2">
                            <Calendar className="h-5 w-5 text-purple-600" />
                            <span className="font-medium text-gray-900">Uptime (30d)</span>
                        </div>
                        <p className="text-2xl font-bold text-gray-900">99.99%</p>
                        <p className="text-xs text-green-600 mt-1">No outages</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
