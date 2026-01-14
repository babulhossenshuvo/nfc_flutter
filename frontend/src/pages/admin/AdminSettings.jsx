import { mockSystemSettings } from '../../data/mockAdminData';
import {
    Save,
    Globe,
    Mail,
    Shield,
    CreditCard,
    FileText,
    Database,
    Bell
} from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function AdminSettings() {
    const [settings, setSettings] = useState(mockSystemSettings);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            toast.success('System settings updated successfully');
        }, 1000);
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
                    <p className="text-gray-600 mt-1">Configure global platform parameters.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="btn-primary flex items-center gap-2"
                >
                    <Save className="h-4 w-4" />
                    {loading ? 'Saving...' : 'Save Changes'}
                </button>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-1 gap-6">

                {/* General Settings */}
                <div className="card">
                    <div className="flex items-center gap-2 mb-6 pb-2 border-b border-gray-100">
                        <Globe className="h-5 w-5 text-primary-600" />
                        <h2 className="text-lg font-semibold text-gray-900">General Configuration</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="label">Platform Name</label>
                            <input
                                type="text"
                                name="platform_name"
                                value={settings.platform_name}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>
                        <div>
                            <label className="label">Support Email</label>
                            <input
                                type="email"
                                name="support_email"
                                value={settings.support_email}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>
                        <div>
                            <label className="label">Default Currency</label>
                            <select
                                name="default_currency"
                                value={settings.default_currency}
                                onChange={handleChange}
                                className="input"
                            >
                                <option value="USD">USD ($)</option>
                                <option value="EUR">EUR (€)</option>
                                <option value="GBP">GBP (£)</option>
                                <option value="CAD">CAD ($)</option>
                            </select>
                        </div>
                        <div>
                            <label className="label">Maintenance Mode</label>
                            <div className="flex items-center gap-3 mt-2">
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="maintenance_mode"
                                        checked={settings.maintenance_mode}
                                        onChange={handleChange}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                                    <span className="ml-3 text-sm font-medium text-gray-700">Enable Maintenance Mode</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Email Settings */}
                <div className="card">
                    <div className="flex items-center gap-2 mb-6 pb-2 border-b border-gray-100">
                        <Mail className="h-5 w-5 text-blue-600" />
                        <h2 className="text-lg font-semibold text-gray-900">Email & Notifications</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="label">From Email Address</label>
                            <input
                                type="email"
                                name="from_email"
                                value={settings.from_email}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>
                        <div>
                            <label className="label">SMTP Host</label>
                            <input
                                type="text"
                                disabled
                                value="smtp.sendgrid.net (Managed)"
                                className="input bg-gray-50 text-gray-500 cursor-not-allowed"
                            />
                        </div>
                    </div>
                </div>

                {/* Security & Access */}
                <div className="card">
                    <div className="flex items-center gap-2 mb-6 pb-2 border-b border-gray-100">
                        <Shield className="h-5 w-5 text-green-600" />
                        <h2 className="text-lg font-semibold text-gray-900">Security & Registration</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="label">Free Trial Duration (Days)</label>
                            <input
                                type="number"
                                name="trial_days"
                                value={settings.trial_days}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>
                        <div className="space-y-4 pt-1">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="allow_registration"
                                    checked={settings.allow_registration}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
                                />
                                <span className="text-sm font-medium text-gray-700">Allow New Registrations</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="require_email_verification"
                                    checked={settings.require_email_verification}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
                                />
                                <span className="text-sm font-medium text-gray-700">Require Email Verification</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="enable_2fa"
                                    checked={settings.enable_2fa}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
                                />
                                <span className="text-sm font-medium text-gray-700">Enable 2FA Support</span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Billing Settings */}
                <div className="card">
                    <div className="flex items-center gap-2 mb-6 pb-2 border-b border-gray-100">
                        <CreditCard className="h-5 w-5 text-purple-600" />
                        <h2 className="text-lg font-semibold text-gray-900">Payment Gateway</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="label">Stripe Mode</label>
                            <div className="flex items-center gap-4 mt-2">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        name="stripe_mode"
                                        value="test"
                                        checked={settings.stripe_mode === 'test'}
                                        onChange={handleChange}
                                        className="text-primary-600 focus:ring-primary-500"
                                    />
                                    <span className="text-sm text-gray-700">Test Mode</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        name="stripe_mode"
                                        value="live"
                                        checked={settings.stripe_mode === 'live'}
                                        onChange={handleChange}
                                        className="text-primary-600 focus:ring-primary-500"
                                    />
                                    <span className="text-sm text-gray-700">Live Production</span>
                                </label>
                            </div>
                        </div>
                        <div>
                            <label className="label">Invoice Prefix</label>
                            <input
                                type="text"
                                name="invoice_prefix"
                                value={settings.invoice_prefix}
                                onChange={handleChange}
                                className="input uppercase"
                            />
                        </div>
                    </div>
                </div>

            </form>
        </div>
    );
}
