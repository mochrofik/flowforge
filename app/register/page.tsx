"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        tenant_id: '', // Diperlukan sesuai validasi Laravel kamu
        role: 'admin', // Default role
    });
    const [error, setError] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.access_token);
                router.push('/dashboard');
            } else {
                // Laravel mengirim error validasi dalam bentuk objek
                setError(data);
            }
        } catch (err) {
            setError({ message: 'Gagal menghubungi server.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 py-12 px-4">
            <div className="w-full max-w-lg p-8 bg-white rounded-xl shadow-lg">
                <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Join FlowForge</h1>
                
                {error && typeof error === 'string' && (
                    <p className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded">{error}</p>
                )}

                <form onSubmit={handleRegister} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input name="name" type="text" required  className="w-full px-4 py-2 mt-1 border rounded-md text-black focus:ring-blue-500 outline-none" onChange={handleChange} />
                            {error?.name && <span className="text-xs text-red-500">{error.name[0]}</span>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Tenant ID (UUID)</label>
                            <input name="tenant_id" type="text" placeholder="Masukkan ID Tenant" required className="w-full px-4 py-2 mt-1 border rounded-md text-black focus:ring-blue-500 outline-none" onChange={handleChange} />
                            {error?.tenant_id && <span className="text-xs text-red-500">ID Tenant tidak valid</span>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input name="email" type="email" required className="w-full px-4 py-2 mt-1 border rounded-md text-black focus:ring-blue-500 outline-none" onChange={handleChange} />
                        {error?.email && <span className="text-xs text-red-500">{error.email[0]}</span>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <input name="password" type="password" required className="w-full px-4 py-2 mt-1 border rounded-md text-black focus:ring-blue-500 outline-none" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
                            <input name="password_confirmation" type="password" required className="w-full px-4 py-2 mt-1 border rounded-md text-black focus:ring-blue-500 outline-none" onChange={handleChange} />
                        </div>
                    </div>
                    {error?.password && <p className="text-xs text-red-500">{error.password[0]}</p>}

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Role</label>
                        <select name="role" className="w-full px-4 py-2 mt-1 border rounded-md text-black outline-none" onChange={handleChange}>
                            <option value="admin">Admin</option>
                            <option value="editor">Editor</option>
                            <option value="viewer">Viewer</option>
                        </select>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className={`w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-md transition duration-200 ${loading ? 'opacity-50' : ''}`}
                    >
                        {loading ? 'Registering...' : 'Create Account'}
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Sudah punya akun? <Link href="/login" className="text-blue-600 hover:underline">Login di sini</Link>
                </p>
            </div>
        </div>
    );
}