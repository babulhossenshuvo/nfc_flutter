import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Plus, Search } from 'lucide-react';
import { clientService } from '../services';
import { useState } from 'react';

export default function ClientList() {
    const [search, setSearch] = useState('');

    const { data, isLoading } = useQuery({
        queryKey: ['clients', { search }],
        queryFn: () => clientService.getAll({ search })
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
                    <p className="text-gray-600 mt-1">Manage your client database</p>
                </div>
                <Link to="/clients/create" className="btn-primary">
                    <Plus className="h-5 w-5" />
                    Add Client
                </Link>
            </div>

            {/* Search */}
            <div className="card">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search clients..."
                        className="input pl-10"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {/* Client Grid */}
            {isLoading ? (
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="spinner" />
                </div>
            ) : data?.data?.clients?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.data.clients.map((client) => (
                        <div key={client.id} className="card-hover">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900">{client.name}</h3>
                                    {client.contact_person && (
                                        <p className="text-sm text-gray-600 mt-1">{client.contact_person}</p>
                                    )}
                                </div>
                                <span className={client.is_active ? 'badge bg-green-100 text-green-800' : 'badge bg-gray-100 text-gray-800'}>
                                    {client.is_active ? 'Active' : 'Inactive'}
                                </span>
                            </div>

                            <div className="space-y-2 mb-4">
                                {client.email && (
                                    <p className="text-sm text-gray-600 flex items-center gap-2">
                                        <span className="text-gray-400">✉️</span>
                                        {client.email}
                                    </p>
                                )}
                                {client.phone && (
                                    <p className="text-sm text-gray-600 flex items-center gap-2">
                                        <span className="text-gray-400">📞</span>
                                        {client.phone}
                                    </p>
                                )}
                                {client.city && (
                                    <p className="text-sm text-gray-600 flex items-center gap-2">
                                        <span className="text-gray-400">📍</span>
                                        {client.city}, {client.state}
                                    </p>
                                )}
                            </div>

                            <div className="pt-4 border-t border-gray-200">
                                <Link
                                    to={`/clients/${client.id}`}
                                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                                >
                                    View Details →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="card text-center py-12">
                    <p className="text-gray-600 mb-4">No clients found</p>
                    <Link to="/clients/create" className="btn-primary inline-flex">
                        <Plus className="h-5 w-5" />
                        Add your first client
                    </Link>
                </div>
            )}
        </div>
    );
}
