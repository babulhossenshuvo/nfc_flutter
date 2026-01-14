import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { FileText, Users, DollarSign, Plus, TrendingUp } from 'lucide-react';
import { invoiceService } from '../services';

export default function Dashboard() {
    const { data: analytics } = useQuery({
        queryKey: ['analytics'],
        queryFn: () => invoiceService.getAnalytics()
    });

    const stats = [
        {
            name: 'Total Invoices',
            value: analytics?.data?.total_invoices || 0,
            icon: FileText,
            color: 'bg-blue-500',
            change: '+12%'
        },
        {
            name: 'Total Revenue',
            value: `$${analytics?.data?.total_amount?.toFixed(2) || '0.00'}`,
            icon: DollarSign,
            color: 'bg-green-500',
            change: '+23%'
        },
        {
            name: 'Pending',
            value: analytics?.data?.status_breakdown?.find(s => s.status === 'pending')?.count || 0,
            icon: TrendingUp,
            color: 'bg-yellow-500',
            change: '-5%'
        },
        {
            name: 'Paid',
            value: analytics?.data?.status_breakdown?.find(s => s.status === 'paid')?.count || 0,
            icon: Users,
            color: 'bg-purple-500',
            change: '+8%'
        }
    ];

    return (
        <div className="space-y-6">
            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/invoices/create" className="btn-primary flex-1 sm:flex-initial">
                    <Plus className="h-5 w-5" />
                    Create Invoice
                </Link>
                <Link to="/clients/create" className="btn-outline flex-1 sm:flex-initial">
                    <Plus className="h-5 w-5" />
                    Add Client
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="card-hover">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">{stat.name}</p>
                                <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                                <p className="text-xs text-green-600 mt-1">{stat.change} from last month</p>
                            </div>
                            <div className={`${stat.color} p-3 rounded-lg`}>
                                <stat.icon className="h-6 w-6 text-white" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Invoices */}
            <div className="card">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold">Recent Invoices</h2>
                    <Link to="/invoices" className="text-sm text-primary-600 hover:text-primary-700">
                        View all →
                    </Link>
                </div>

                <div className="text-center py-12 text-gray-500">
                    <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No recent invoices</p>
                    <Link to="/invoices/create" className="btn-primary mt-4 inline-flex">
                        Create your first invoice
                    </Link>
                </div>
            </div>
        </div>
    );
}
