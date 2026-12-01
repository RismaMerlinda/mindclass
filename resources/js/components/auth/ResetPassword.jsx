import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Lock, ArrowLeft, AlertCircle, CheckCircle2, Loader2, KeyRound, Eye, EyeOff } from 'lucide-react';

export default function ResetPassword({ onNavigate }) {
    const [token, setToken] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const urlToken = params.get('token');
        const urlEmail = params.get('email');

        if (urlToken) setToken(urlToken);
        if (urlEmail) setEmail(urlEmail);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage(null);
        setSuccessMessage(null);

        if (!token) {
            setErrorMessage('Token reset kata sandi tidak ditemukan atau tautan tidak valid.');
            return;
        }
        if (!email) {
            setErrorMessage('Alamat email wajib diisi.');
            return;
        }
        if (!password || password.length < 8) {
            setErrorMessage('Kata sandi baru minimal 8 karakter.');
            return;
        }
        if (password !== passwordConfirmation) {
            setErrorMessage('Konfirmasi kata sandi baru tidak cocok.');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axios.post('/api/auth/reset-password', {
                token,
                email,
                password,
                password_confirmation: passwordConfirmation,
            });

            if (response.data && response.data.success) {
                setSuccessMessage(response.data.message || 'Kata sandi berhasil diperbarui.');
            }
        } catch (error) {
            console.error('Reset password error:', error);
            if (error.response) {
                setErrorMessage(error.response.data.message || 'Gagal mengatur ulang kata sandi.');
            } else {
                setErrorMessage('Tidak dapat terhubung ke server. Periksa jaringan Anda.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md px-4">
                <button
                    type="button"
                    onClick={() => onNavigate('/login')}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-blue-600 mb-6 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Kembali ke Halaman Login
                </button>

                <div className="text-center">
                    <div className="inline-flex w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 items-center justify-center text-blue-600 mb-3 shadow-xs">
                        <KeyRound className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Atur Ulang Kata Sandi
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                        Buat kata sandi baru yang aman untuk akun MINDCLASS Anda.
                    </p>
                </div>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
                <div className="bg-white py-8 px-6 sm:px-8 shadow-xs rounded-2xl border border-slate-200">
                    {successMessage ? (
                        <div className="space-y-5 text-center">
                            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-left">
                                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                <div className="text-xs text-emerald-800 leading-relaxed font-medium">
                                    {successMessage}
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => onNavigate('/login')}
                                className="w-full py-2.5 px-4 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-xs transition-colors cursor-pointer"
                            >
                                Masuk dengan Kata Sandi Baru
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate className="space-y-4">
                            {errorMessage && (
                                <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
                                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                                    <div className="text-xs text-red-800 leading-relaxed font-medium">
                                        {errorMessage}
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                    Alamat Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={isSubmitting}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                    Kata Sandi Baru <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                        <Lock className="w-4 h-4" />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        disabled={isSubmitting}
                                        placeholder="Min. 8 karakter"
                                        className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                    Konfirmasi Kata Sandi Baru <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                        <Lock className="w-4 h-4" />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={passwordConfirmation}
                                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                                        disabled={isSubmitting}
                                        placeholder="Ulangi kata sandi baru"
                                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-2.5 px-4 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            <span>Menyimpan Sandi Baru...</span>
                                        </>
                                    ) : (
                                        <span>Perbarui Kata Sandi</span>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
