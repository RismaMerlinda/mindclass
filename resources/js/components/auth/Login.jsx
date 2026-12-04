import React, { useState } from 'react';
import axios from 'axios';
import { Mail, Lock, LogIn, ArrowLeft, AlertCircle, Loader2, Sparkles, Eye, EyeOff, UserCheck } from 'lucide-react';

export default function Login({ onNavigate, onLoginSuccess }) {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        remember: false,
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const [fieldErrors, setFieldErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
        if (fieldErrors[name]) {
            setFieldErrors((prev) => ({ ...prev, [name]: null }));
        }
        setErrorMessage(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage(null);
        setFieldErrors({});

        // Frontend validation
        const errors = {};
        if (!formData.email.trim()) {
            errors.email = 'Alamat email wajib diisi.';
        }
        if (!formData.password) {
            errors.password = 'Kata sandi wajib diisi.';
        }

        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axios.post('/api/auth/login', formData);

            if (response.data && response.data.success) {
                if (onLoginSuccess) {
                    onLoginSuccess(response.data.user);
                }
                const redirectPath = response.data.redirect_url ||
                    (response.data.user?.role === 'student' ? '/student/learning' : '/teacher/dashboard');
                onNavigate(redirectPath);
            }
        } catch (error) {
            console.error('Login error:', error);
            if (error.response) {
                if (error.response.status === 429) {
                    setErrorMessage(error.response.data.message || 'Terlalu banyak percobaan login gagal. Mohon tunggu.');
                } else if (error.response.status === 422) {
                    setErrorMessage(error.response.data.message || 'Email atau kata sandi yang Anda masukkan salah.');
                    if (error.response.data.errors) {
                        setFieldErrors(error.response.data.errors);
                    }
                } else {
                    setErrorMessage(error.response.data.message || 'Terjadi kesalahan pada server saat proses login.');
                }
            } else {
                setErrorMessage('Tidak dapat terhubung ke server. Pastikan koneksi internet aktif.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
            <div className="sm:mx-auto sm:w-full sm:max-w-md px-4">
                {/* Back to Home Button */}
                <button
                    type="button"
                    onClick={() => onNavigate('/')}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-blue-600 mb-6 transition-colors cursor-pointer"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Kembali ke Halaman Utama
                </button>

                {/* Logo Header */}
                <div className="text-center">
                    <div className="inline-flex justify-center mb-3">
                        <img
                            src="/images/mindclass-logo.png"
                            alt="Logo MINDCLASS"
                            className="h-16 w-auto object-contain"
                        />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        Masuk ke MIND<span className="text-blue-600">CLASS</span>
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-500 font-normal">
                        Platform Pembelajaran Adaptif &amp; Inklusif Cerebral Palsy
                    </p>
                </div>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
                <div className="bg-white py-8 px-6 sm:px-8 shadow-xs rounded-2xl border border-slate-200">
                    {/* Error Banner */}
                    {errorMessage && (
                        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
                            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-red-800 leading-relaxed font-medium">
                                {errorMessage}
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                        {/* Email Input */}
                        <div>
                            <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                Alamat Email
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                    placeholder="nama@sekolah.sch.id"
                                    className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white transition-all focus:outline-none focus:ring-2 ${
                                        fieldErrors.email
                                            ? 'border-red-400 focus:ring-red-100'
                                            : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                                    }`}
                                />
                            </div>
                            {fieldErrors.email && (
                                <p className="mt-1 text-xs text-red-600 font-medium">
                                    {Array.isArray(fieldErrors.email) ? fieldErrors.email[0] : fieldErrors.email}
                                </p>
                            )}
                        </div>

                        {/* Password Input */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                                    Kata Sandi
                                </label>
                                <button
                                    type="button"
                                    onClick={() => onNavigate('/forgot-password')}
                                    className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                                >
                                    Lupa Kata Sandi?
                                </button>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                    <Lock className="w-4 h-4" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                    placeholder="••••••••"
                                    className={`w-full pl-10 pr-11 py-2.5 text-sm rounded-xl border bg-white transition-all focus:outline-none focus:ring-2 ${
                                        fieldErrors.password
                                            ? 'border-red-400 focus:ring-red-100'
                                            : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                                    }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {fieldErrors.password && (
                                <p className="mt-1 text-xs text-red-600 font-medium">
                                    {Array.isArray(fieldErrors.password) ? fieldErrors.password[0] : fieldErrors.password}
                                </p>
                            )}
                        </div>

                        {/* Remember Me Checkbox */}
                        <div className="flex items-center">
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                checked={formData.remember}
                                onChange={handleChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                            />
                            <label htmlFor="remember" className="ml-2 block text-xs font-medium text-slate-700">
                                Ingat saya di peramban ini
                            </label>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 shadow-xs hover:shadow flex items-center justify-center gap-2 transition-all cursor-pointer"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Memverifikasi Akun...</span>
                                    </>
                                ) : (
                                    <>
                                        <LogIn className="w-4 h-4" />
                                        <span>Masuk Sekarang</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Notice & Registration Link */}
                    <div className="mt-6 pt-5 border-t border-slate-100 text-center space-y-3">
                        <p className="text-xs text-slate-600">
                            Belum memiliki akun pendidik?{' '}
                            <button
                                type="button"
                                onClick={() => onNavigate('/register')}
                                className="font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                            >
                                Daftar sebagai Guru
                            </button>
                        </p>

                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 text-left flex items-start gap-2">
                            <UserCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                            <span>
                                <strong>Akun Siswa:</strong> Akun siswa didaftarkan oleh guru pendamping melalui menu manajemen siswa. Silakan hubungi guru Anda untuk mendapatkan akses belajar.
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
