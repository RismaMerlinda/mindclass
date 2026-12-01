import React, { useState } from 'react';
import axios from 'axios';
import { Mail, ArrowLeft, AlertCircle, CheckCircle2, Loader2, KeyRound } from 'lucide-react';

export default function ForgotPassword({ onNavigate }) {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const [successData, setSuccessData] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage(null);
        setSuccessData(null);

        if (!email.trim()) {
            setErrorMessage('Alamat email wajib diisi.');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axios.post('/api/auth/forgot-password', { email });

            if (response.data && response.data.success) {
                setSuccessData(response.data);
            }
        } catch (error) {
            console.error('Forgot password error:', error);
            if (error.response) {
                setErrorMessage(error.response.data.message || 'Gagal memproses permohonan reset kata sandi.');
            } else {
                setErrorMessage('Tidak dapat terhubung ke server. Periksa koneksi Anda.');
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
                        Pemulihan Kata Sandi
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                        Masukkan email akun MINDCLASS Anda untuk menerima tautan instruksi pemulihan.
                    </p>
                </div>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
                <div className="bg-white py-8 px-6 sm:px-8 shadow-xs rounded-2xl border border-slate-200">
                    {/* Success Alert */}
                    {successData ? (
                        <div className="space-y-4">
                            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                <div className="text-xs text-emerald-800 leading-relaxed font-medium">
                                    {successData.message}
                                </div>
                            </div>

                            {successData.notice && (
                                <p className="text-[11px] text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200">
                                    {successData.notice}
                                </p>
                            )}

                            {/* Development helper shortcut if debug is on */}
                            {successData.token_debug && (
                                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 text-xs text-blue-900 space-y-2.5">
                                    <div className="font-bold text-blue-800">Mode Pengembangan / Pengujian Lokal:</div>
                                    <p className="text-[11px] text-blue-700 leading-relaxed">
                                        Token reset dibuat di database. Anda dapat langsung membuka form reset:
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => onNavigate(`/reset-password?token=${successData.token_debug}&email=${encodeURIComponent(email)}`)}
                                        className="w-full py-2 px-3 bg-blue-600 text-white rounded-lg font-semibold text-xs hover:bg-blue-700 transition-colors shadow-xs"
                                    >
                                        Buka Form Reset Password Sekarang &rarr;
                                    </button>
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={() => onNavigate('/login')}
                                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition-colors text-center"
                            >
                                Selesai &bull; Kembali ke Login
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate className="space-y-5">
                            {errorMessage && (
                                <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
                                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                                    <div className="text-xs text-red-800 leading-relaxed font-medium">
                                        {errorMessage}
                                    </div>
                                </div>
                            )}

                            <div>
                                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                    Alamat Email Terdaftar
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                        <Mail className="w-4 h-4" />
                                    </div>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        disabled={isSubmitting}
                                        placeholder="nama@sekolah.sch.id"
                                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 transition-all placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-2.5 px-4 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Memproses Permintaan...</span>
                                    </>
                                ) : (
                                    <span>Kirim Tautan Pemulihan</span>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
