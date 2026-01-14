import { Bell } from 'lucide-react';
import useAuthStore from '../store/authStore';

export default function Header() {
    const user = useAuthStore((state) => state.user);

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30 lg:mt-0 mt-14">
            <div className="px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Welcome back, {user?.full_name || 'User'}
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Manage your invoices and clients
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                            <Bell className="h-6 w-6" />
                            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
