"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        // Tenant Data
        company_name: '',
        domain: '',
        // User Data
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            // LANGKAH 1: Create Tenant
            const tenantRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tenant/tenants`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.company_name,
                    domain: formData.domain,
                    settings: {} // Opsional sesuai validator kamu
                }),
            });

            const tenantData = await tenantRes.json();

            console.log("tenantData", tenantData);
            

            if (!tenantRes.ok) {
                setError({ tenant: tenantData });
                setLoading(false);
                return;
            }

            // LANGKAH 2: Register User menggunakan tenant_id yang baru dibuat
            const userRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tenant_id: tenantData.data.id, // ID dari hasil langkah 1
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    password_confirmation: formData.password_confirmation,
                    role: 'admin', // Registrasi pertama otomatis jadi Admin
                }),
            });

            const userData = await userRes.json();

            if (userRes.ok) {
                localStorage.setItem('token', userData.access_token);
                router.push('/dashboard');
            } else {
                setError({ user: userData });
            }
        } catch (err) {
            setError({ message: 'Gagal menghubungi server.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 py-12 px-4">
            <div className="w-full max-w-xl p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900">Get Started with FlowForge</h1>
                    <p className="text-gray-500 mt-2">Create your organization and admin account</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-6">
                    {/* SECTION: TENANT INFO */}
                    <div className="p-4 bg-blue-50 rounded-lg space-y-4">
                        <h2 className="text-sm font-bold text-blue-800 uppercase tracking-wider">Organization Details</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 uppercase">Company Name</label>
                                <input name="company_name" type="text" required placeholder="FikTech Corp" className="w-full px-4 py-2 mt-1 border rounded-md text-black outline-none focus:ring-2 focus:ring-blue-400" onChange={handleChange} />
                                {error?.tenant?.name && <span className="text-xs text-red-500">{error.tenant.name[0]}</span>}
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 uppercase">Domain Prefix</label>
                                <div className="flex items-center mt-1">
                                    <input name="domain" type="text" required placeholder="fiktech" className="w-full px-4 py-2 border rounded-l-md text-black outline-none focus:ring-2 focus:ring-blue-400" onChange={handleChange} />
                                    <span className="bg-gray-200 px-3 py-2 border border-l-0 rounded-r-md text-gray-600 text-sm">.flowforge.com</span>
                                </div>
                                {error?.tenant?.domain && <span className="text-xs text-red-500">Domain sudah dipakai</span>}
                            </div>
                        </div>
                    </div>

                    {/* SECTION: USER INFO */}
                    <div className="space-y-4">
                        <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Admin Credentials</h2>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 uppercase">Full Name</label>
                            <input name="name" type="text" required className="w-full px-4 py-2 mt-1 border rounded-md text-black outline-none focus:ring-2 focus:ring-blue-400" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 uppercase">Email Address</label>
                            <input name="email" type="email" required className="w-full px-4 py-2 mt-1 border rounded-md text-black outline-none focus:ring-2 focus:ring-blue-400" onChange={handleChange} />
                            {error?.user?.email && <span className="text-xs text-red-500">{error.user.email[0]}</span>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 uppercase">Password</label>
                                <input name="password" type="password" required className="w-full px-4 py-2 mt-1 border rounded-md text-black outline-none focus:ring-2 focus:ring-blue-400" onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 uppercase">Confirm</label>
                                <input name="password_confirmation" type="password" required className="w-full px-4 py-2 mt-1 border rounded-md text-black outline-none focus:ring-2 focus:ring-blue-400" onChange={handleChange} />
                            </div>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className={`w-full py-3 px-4 bg-gray-900 hover:bg-black text-white font-bold rounded-lg transition duration-200 shadow-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {loading ? 'Setting up your workspace...' : 'Create My Workspace'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-500">
                    Already have an account? <Link href="/login" className="text-blue-600 font-bold hover:underline">Sign In</Link>
                </p>
            </div>
        </div>
    );
}