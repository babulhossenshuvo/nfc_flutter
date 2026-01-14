import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    CreditCard,
    Settings,
    Activity,
    LogOut,
    Menu,
    X,
    BarChart3
} from 'lucide-react';
import { useState } from 'react';
import useAuthStore from '../store/authStore';

const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Subscriptions', href: '/admin/subscriptions', icon: CreditCard },
    { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    { name: 'Activities', href: '/admin/activities', icon: Activity },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminSidebar() {
    const location = useLocation();
    const navigate = useNavigate();
    const logout = useAuthStore((state) => state.logout);
    const user = useAuthStore((state) => state.user);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const switchToDriverPanel = () => {
        navigate('/dashboard');
    };

    return (
        <>
            {/* Mobile menu button */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-primary-600 to-primary-700 border-b border-primary-800 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <LayoutDashboard className="h-6 w-6 text-white" />
                    <span className="font-bold text-lg text-white">Admin Panel</span>
                </div>
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="p-2 rounded-lg hover:bg-primary-500 text-white"
                >
                    {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile menu overlay */}
            {mobileMenuOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-gray-900/50 z-40"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed top-0 left-0 bottom-0 z-40 w-64 bg-gradient-to-b from-primary-700 to-primary-900 transform transition-transform duration-200 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="h-16 flex items-center px-6 border-b border-primary-600">
                        <LayoutDashboard className="h-8 w-8 text-white" />
                        <span className="ml-2 text-xl font-bold text-white">SaaS Admin</span>
                    </div>

                    {/* Admin Badge */}
                    <div className="px-4 py-3 bg-primary-800/50">
                        <div className="flex items-center gap-2 text-sm">
                            <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-primary-100">Super Administrator</span>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                        {navigation.map((item) => {
                            const isActive = location.pathname === item.href ||
                                location.pathname.startsWith(item.href + '/');
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive
                                            ? 'bg-white text-primary-700 shadow-lg'
                                            : 'text-white hover:bg-primary-600'
                                        }
                  `}
                                >
                                    <item.icon className="h-5 w-5" />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User section */}
                    <div className="border-t border-primary-600 p-4">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-white flex items-center justify-center text-primary-700 font-semibold">
                                A
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white truncate">
                                    Admin User
                                </p>
                                <p className="text-xs text-primary-200 truncate">
                                    admin@invoicesaas.com
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={switchToDriverPanel}
                            className="w-full px-4 py-2 mb-2 text-sm text-white bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                            <LayoutDashboard className="h-4 w-4" />
                            Switch to Driver Panel
                        </button>

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-200 hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                            <LogOut className="h-4 w-4" />
                            Logout
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}
