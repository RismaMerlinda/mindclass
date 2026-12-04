import React, { useState } from 'react';
import axios from 'axios';
import { User, Mail, Lock, Building, Phone, UserPlus, ArrowLeft, AlertCircle, Loader2, Sparkles, ShieldCheck, Eye, EyeOff } from 'lucide-react';

export default function RegisterTeacher({ onNavigate, onRegisterSuccess }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        school_name: '',
        phone_number: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const [fieldErrors, setFieldErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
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
        if (!formData.name.trim()) errors.name = 'Nama lengkap wajib diisi.';
        if (!formData.email.trim()) errors.email = 'Alamat email wajib diisi.';
        if (!formData.school_name.trim()) errors.school_name = 'Nama sekolah / institusi wajib diisi.';
        if (!formData.password) errors.password = 'Kata sandi wajib diisi.';
        else if (formData.password.length < 8) errors.password = 'Kata sandi minimal 8 karakter.';
        if (formData.password !== formData.password_confirmation) {
            errors.password_confirmation = 'Konfirmasi kata sandi tidak cocok.';
        }

        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axios.post('/api/auth/register-teacher', formData);

            if (response.data && response.data.success) {
                if (onRegisterSuccess) {
                    onRegisterSuccess(response.data.user);
                }
                onNavigate(response.data.redirect_url || '/teacher/dashboard');
            }
        } catch (error) {
            console.error('Registration error:', error);
            if (error.response) {
                if (error.response.status === 422) {
                    setErrorMessage(error.response.data.message || 'Validasi pendaftaran gagal. Mohon lengkapi formulir dengan benar.');
                    if (error.response.data.errors) {
                        setFieldErrors(error.response.data.errors);
                    }
                } else {
                    setErrorMessage(error.response.data.message || 'Terjadi kesalahan pada server saat pendaftaran.');
                }
            } else {
                setErrorMessage('Tidak dapat terhubung ke server. Periksa koneksi jaringan Anda.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
            <div className="sm:mx-auto sm:w-full sm:max-w-xl px-4">
                {/* Back to Home Button */}
                <button
                    type="button"
                    onClick={() => onNavigate('/')}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-blue-600 mb-6 transition-colors cursor-pointer"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Kembali ke Halaman Utama
                </button>

                {/* Header */}
                <div className="text-center">
                    <div className="flex justify-center mb-3">
                        <img
                            src="/images/mindclass-logo.png"
                            alt="Logo MINDCLASS"
                            className="h-16 w-auto object-contain"
                        />
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                        <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                        Pendaftaran Guru &amp; Terapis
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        Bergabung Bersama MIND<span className="text-blue-600">CLASS</span>
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-md mx-auto font-normal">
                        Kelola pembelajaran adaptif, rancang permainan inklusif, dan pantau kemajuan motorik siswa Cerebral Palsy.
                    </p>
                </div>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl px-4">
                <div className="bg-white py-8 px-6 sm:px-10 shadow-xs rounded-2xl border border-slate-200">
                    {/* Role Enforcement Badge */}
                    <div className="mb-6 p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div className="text-xs text-blue-950 leading-relaxed">
                            <span className="font-bold">Role Otomatis: Teacher (Guru / Fasilitator).</span> Pendaftaran siswa dilakukan secara terarah oleh guru pendamping dari dashboard sekolah demi keamanan dan penyesuaian profil akses motorik anak.
                        </div>
                    </div>

                    {/* Error Banner */}
                    {errorMessage && (
                        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-red-800 leading-relaxed font-medium">
                                {errorMessage}
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                        {/* Name Input */}
                        <div>
                            <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                Nama Lengkap &amp; Gelar <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                    <User className="w-4 h-4" />
                                </div>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                    placeholder="Contoh: Ibu Siti Rahmawati, S.Pd."
                                    className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white transition-all focus:outline-none focus:ring-2 ${
                                        fieldErrors.name
                                            ? 'border-red-400 focus:ring-red-100'
                                            : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                                    }`}
                                />
                            </div>
                            {fieldErrors.name && (
                                <p className="mt-1 text-xs text-red-600 font-medium">
                                    {Array.isArray(fieldErrors.name) ? fieldErrors.name[0] : fieldErrors.name}
                                </p>
                            )}
                        </div>

                        {/* Email Input */}
                        <div>
                            <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                Alamat Email Institusi / Pribadi <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                    placeholder="siti.rahmawati@slb-pembina.sch.id"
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

                        {/* School Name & Phone Row */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="school_name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                    Nama Sekolah / SLB <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                        <Building className="w-4 h-4" />
                                    </div>
                                    <input
                                        id="school_name"
                                        name="school_name"
                                        type="text"
                                        value={formData.school_name}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        placeholder="Contoh: SLB Negeri 1 Banyumas"
                                        className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white transition-all focus:outline-none focus:ring-2 ${
                                            fieldErrors.school_name
                                                ? 'border-red-400 focus:ring-red-100'
                                                : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                                        }`}
                                    />
                                </div>
                                {fieldErrors.school_name && (
                                    <p className="mt-1 text-xs text-red-600 font-medium">
                                        {Array.isArray(fieldErrors.school_name) ? fieldErrors.school_name[0] : fieldErrors.school_name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="phone_number" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                    Nomor Telepon / WA <span className="text-slate-400">(Opsional)</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                        <Phone className="w-4 h-4" />
                                    </div>
                                    <input
                                        id="phone_number"
                                        name="phone_number"
                                        type="text"
                                        value={formData.phone_number}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        placeholder="081234567890"
                                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Password & Confirm Row */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                    Kata Sandi <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                        <Lock className="w-4 h-4" />
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={formData.password}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        placeholder="Min. 8 karakter"
                                        className={`w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border bg-white transition-all focus:outline-none focus:ring-2 ${
                                            fieldErrors.password
                                                ? 'border-red-400 focus:ring-red-100'
                                                : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                                    >
                                        {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                    </button>
                                </div>
                                {fieldErrors.password && (
                                    <p className="mt-1 text-xs text-red-600 font-medium">
                                        {Array.isArray(fieldErrors.password) ? fieldErrors.password[0] : fieldErrors.password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="password_confirmation" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                    Konfirmasi Sandi <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                        <Lock className="w-4 h-4" />
                                    </div>
                                    <input
                                        id="password_confirmation"
                                        name="password_confirmation"
                                        type={showPassword ? 'text' : 'password'}
                                        value={formData.password_confirmation}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        placeholder="Ulangi kata sandi"
                                        className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white transition-all focus:outline-none focus:ring-2 ${
                                            fieldErrors.password_confirmation
                                                ? 'border-red-400 focus:ring-red-100'
                                                : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                                        }`}
                                    />
                                </div>
                                {fieldErrors.password_confirmation && (
                                    <p className="mt-1 text-xs text-red-600 font-medium">
                                        {Array.isArray(fieldErrors.password_confirmation) ? fieldErrors.password_confirmation[0] : fieldErrors.password_confirmation}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-3">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 shadow-xs hover:shadow flex items-center justify-center gap-2 transition-all cursor-pointer"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Mendaftarkan Akun Guru...</span>
                                    </>
                                ) : (
                                    <>
                                        <UserPlus className="w-4 h-4" />
                                        <span>Daftar Akun Guru Sekarang</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Login Link */}
                    <div className="mt-6 pt-5 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-600">
                            Sudah memiliki akun guru?{' '}
                            <button
                                type="button"
                                onClick={() => onNavigate('/login')}
                                className="font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                            >
                                Masuk ke Akun Anda
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
