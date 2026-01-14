import { useState } from 'react';
import { Search, UserCheck, UserX, Mail, Phone, Calendar, DollarSign } from 'lucide-react';
import { mockAllUsers } from '../../data/mockAdminData';

export default function AdminUsers() {
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const filteredUsers = mockAllUsers.filter(user => {
        const matchesSearch = user.full_name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = filterStatus === 'all' ||
            (filterStatus === 'active' && user.is_active) ||
            (filterStatus === 'trial' && user.subscription_status === 'trial');
        return matchesSearch && matchesStatus && user.user_type !== 'admin';
    });

    const getStatusBadge = (status) => {
        const badges = {
            'trial': 'badge bg-yellow-100 text-yellow-800',
            'active': 'badge bg-green-100 text-green-800',
            'inactive': 'badge bg-gray-100 text-gray-800',
            'cancelled': 'badge bg-red-100 text-red-800'
        };
        return badges[status] || badges.inactive;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
                <p className="text-gray-600 mt-1">Manage all platform users and their subscriptions</p>
            </div>

            {/* Filters */}
            <div className="card">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search users..."
                                className="input pl-10"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                    <select
                        className="input"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="all">All Users</option>
                        <option value="active">Active</option>
                        <option value="trial">Trial Users</option>
                    </select>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="card">
                    <p className="text-sm text-gray-600">Total Users</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">
                        {mockAllUsers.filter(u => u.user_type !== 'admin').length}
                    </p>
                </div>
                <div className="card">
                    <p className="text-sm text-gray-600">Active Subscriptions</p>
                    <p className="text-2xl font-bold text-green-600 mt-2">
                        {mockAllUsers.filter(u => u.subscription_status === 'active').length}
                    </p>
                </div>
                <div className="card">
                    <p className="text-sm text-gray-600">Trial Users</p>
                    <p className="text-2xl font-bold text-yellow-600 mt-2">
                        {mockAllUsers.filter(u => u.subscription_status === 'trial').length}
                    </p>
                </div>
                <div className="card">
                    <p className="text-sm text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-bold text-purple-600 mt-2">
                        ${mockAllUsers.reduce((sum, u) => sum + (u.total_revenue || 0), 0).toFixed(2)}
                    </p>
                </div>
            </div>

            {/* Users Table */}
            <div className="card overflow-hidden p-0">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead className="thead">
                            <tr>
                                <th className="th">User</th>
                                <th className="th">Contact</th>
                                <th className="th">Subscription</th>
                                <th className="th">Invoices</th>
                                <th className="th">Revenue</th>
                                <th className="th">Joined</th>
                                <th className="th">Status</th>
                                <th className="th">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="tr">
                                    <td className="td">
                                        <div>
                                            <p className="font-medium text-gray-900">{user.full_name}</p>
                                            <p className="text-sm text-gray-500">{user.email}</p>
                                        </div>
                                    </td>
                                    <td className="td">
                                        <div className="flex flex-col gap-1">
                                            {user.phone && (
                                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                                    <Phone className="h-3 w-3" />
                                                    {user.phone}
                                                </div>
                                            )}
                                            {user.email_verified ? (
                                                <span className="text-xs text-green-600 flex items-center gap-1">
                                                    <UserCheck className="h-3 w-3" />
                                                    Verified
                                                </span>
                                            ) : (
                                                <span className="text-xs text-red-600 flex items-center gap-1">
                                                    <UserX className="h-3 w-3" />
                                                    Not Verified
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="td">
                                        <div>
                                            <p className="font-medium text-gray-900">{user.subscription_plan}</p>
                                            <span className={getStatusBadge(user.subscription_status)}>
                                                {user.subscription_status}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="td">
                                        <span className="font-semibold text-gray-900">
                                            {user.total_invoices}
                                        </span>
                                    </td>
                                    <td className="td">
                                        <span className="font-semibold text-green-600">
                                            ${user.total_revenue.toFixed(2)}
                                        </span>
                                    </td>
                                    <td className="td">
                                        <div className="flex items-center gap-1 text-sm text-gray-600">
                                            <Calendar className="h-3 w-3" />
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="td">
                                        {user.is_active ? (
                                            <span className="badge bg-green-100 text-green-800">Active</span>
                                        ) : (
                                            <span className="badge bg-gray-100 text-gray-800">Inactive</span>
                                        )}
                                    </td>
                                    <td className="td">
                                        <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
