import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';

export default function AdminLayout() {
    return (
        <div className="min-h-screen bg-gray-50">
            <AdminSidebar />
            <div className="lg:pl-64">
                <main className="py-6 px-4 sm:px-6 lg:px-8 lg:mt-0 mt-14">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
