import { mockPlatformActivities, mockPaymentTransactions } from '../../data/mockAdminData';
import {
    Activity,
    CreditCard,
    UserPlus,
    FileText,
    CheckCircle,
    AlertCircle,
    Search,
    Filter
} from 'lucide-react';
import { useState } from 'react';

export default function AdminActivities() {
    const [activeTab, setActiveTab] = useState('all');

    const getActivityIcon = (action) => {
        switch (action) {
            case 'created_invoice': return <FileText className="h-4 w-4 text-blue-600" />;
            case 'upgraded_subscription': return <CreditCard className="h-4 w-4 text-purple-600" />;
            case 'registered': return <UserPlus className="h-4 w-4 text-green-600" />;
            case 'paid_invoice': return <CheckCircle className="h-4 w-4 text-green-600" />;
            default: return <Activity className="h-4 w-4 text-gray-600" />;
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'succeeded': return <span className="badge badge-success">Succeeded</span>;
            case 'failed': return <span className="badge badge-error">Failed</span>;
            case 'pending': return <span className="badge badge-warning">Pending</span>;
            default: return <span className="badge bg-gray-100 text-gray-800">{status}</span>;
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Platform Activity</h1>
                <p className="text-gray-600 mt-1">Monitor user actions and system events.</p>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <button
                        onClick={() => setActiveTab('all')}
                        className={`
                            whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                            ${activeTab === 'all'
                                ? 'border-primary-500 text-primary-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                        `}
                    >
                        All Activities
                    </button>
                    <button
                        onClick={() => setActiveTab('security')}
                        className={`
                            whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                            ${activeTab === 'security'
                                ? 'border-primary-500 text-primary-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                        `}
                    >
                        Security Logs
                    </button>
                    <button
                        onClick={() => setActiveTab('payments')}
                        className={`
                            whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                            ${activeTab === 'payments'
                                ? 'border-primary-500 text-primary-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                        `}
                    >
                        Transactions
                    </button>
                </nav>
            </div>

            {/* Filter Bar */}
            <div className="flex gap-4 mb-6">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search logs..."
                        className="input pl-10 w-full"
                    />
                </div>
                <button className="btn-secondary flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    Filter
                </button>
            </div>

            {/* Content Area */}
            <div className="space-y-6">
                {activeTab === 'all' && (
                    <div className="card divide-y divide-gray-100 p-0">
                        {mockPlatformActivities.map((activity) => (
                            <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-gray-100 rounded-full mt-1">
                                        {getActivityIcon(activity.action)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900">
                                            {activity.user_name}
                                        </p>
                                        <p className="text-sm text-gray-600 mt-0.5">
                                            {activity.description}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {new Date(activity.timestamp).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'payments' && (
                    <div className="card overflow-hidden p-0">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Transaction ID</th>
                                    <th className="px-6 py-4">User</th>
                                    <th className="px-6 py-4">Plan</th>
                                    <th className="px-6 py-4">Amount</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {mockPaymentTransactions.map((tx) => (
                                    <tr key={tx.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-mono text-gray-600">
                                            #{tx.id}00X9{tx.invoice_id.substring(4, 8)}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            {tx.user_name}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {tx.plan}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            ${tx.amount.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(tx.status)}
                                        </td>
                                        <td className="px-6 py-4 text-gray-500">
                                            {new Date(tx.transaction_date).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'security' && (
                    <div className="card p-8 text-center bg-gray-50 border-dashed border-2 border-gray-200">
                        <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                        <h3 className="text-lg font-medium text-gray-900">No Security Incidents</h3>
                        <p className="text-gray-500 mt-1">System is healthy and secure. No suspicious login attempts detected in the last 24 hours.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
