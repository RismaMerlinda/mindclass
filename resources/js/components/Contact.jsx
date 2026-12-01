import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, User, BookOpen, MessageSquare, MapPin, Phone, Clock } from 'lucide-react';

export default function Contact({ prefilledSubject }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const [frontendErrors, setFrontendErrors] = useState({});
    const [backendErrors, setBackendErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(null);
    const [generalError, setGeneralError] = useState(null);

    // Update subject if prefilled from Pricing section
    useEffect(() => {
        if (prefilledSubject) {
            setFormData((prev) => ({
                ...prev,
                subject: `Informasi & Pendaftaran: ${prefilledSubject}`,
            }));
        }
    }, [prefilledSubject]);

    const validateForm = () => {
        const errors = {};
        if (!formData.name.trim()) {
            errors.name = 'Nama lengkap wajib diisi.';
        } else if (formData.name.trim().length < 2) {
            errors.name = 'Nama minimal terdiri dari 2 karakter.';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            errors.email = 'Alamat email wajib diisi.';
        } else if (!emailRegex.test(formData.email.trim())) {
            errors.email = 'Format alamat email tidak valid.';
        }

        if (!formData.subject.trim()) {
            errors.subject = 'Subjek pesan wajib diisi.';
        } else if (formData.subject.trim().length < 3) {
            errors.subject = 'Subjek minimal terdiri dari 3 karakter.';
        }

        if (!formData.message.trim()) {
            errors.message = 'Isi pesan wajib diisi.';
        } else if (formData.message.trim().length < 5) {
            errors.message = 'Pesan minimal terdiri dari 5 karakter.';
        }

        setFrontendErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (frontendErrors[name]) {
            setFrontendErrors((prev) => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
        }
        if (backendErrors[name]) {
            setBackendErrors((prev) => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
        }
        if (generalError) {
            setGeneralError(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setGeneralError(null);
        setBackendErrors({});

        if (!validateForm()) return;

        setIsSubmitting(true);
        try {
            const response = await axios.post('/api/contact-messages', formData);
            if (response.data && response.data.success) {
                setSubmitSuccess(response.data);
                setFormData({
                    name: '',
                    email: '',
                    subject: '',
                    message: '',
                });
                setFrontendErrors({});
                setBackendErrors({});
            } else {
                setGeneralError(response.data.message || 'Gagal mengirim pesan. Silakan coba kembali.');
            }
        } catch (error) {
            console.error('Contact form submission error:', error);
            if (error.response) {
                if (error.response.status === 422 && error.response.data.errors) {
                    setBackendErrors(error.response.data.errors);
                    setGeneralError(error.response.data.message || 'Terdapat kesalahan pada input formulir Anda.');
                } else {
                    setGeneralError(
                        error.response.data.message ||
                        `Terjadi kesalahan pada server (Status: ${error.response.status}). Silakan coba beberapa saat lagi.`
                    );
                }
            } else if (error.request) {
                setGeneralError('Tidak dapat terhubung ke server backend MINDCLASS. Pastikan koneksi server aktif.');
            } else {
                setGeneralError('Terjadi kesalahan saat memproses permintaan Anda: ' + error.message);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-20 lg:py-28 bg-[#F8FAFC] relative border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
                        Hubungi Kami
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Konsultasi &amp; Uji Coba Implementasi MINDCLASS
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        Tertarik menerapkan sistem pembelajaran adaptif untuk SLB atau sekolah inklusi Anda?
                        Kirimkan pertanyaan atau permohonan demo kepada tim kami.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left Column: Direct Contact Info & Assurance */}
                    <div className="lg:col-span-5 space-y-5">
                        <div className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-xs space-y-6">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                                Kantor &amp; Layanan Pengembang
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                                Kami siap berdiskusi dengan kepala sekolah, guru pendamping khusus, terapis okupasi, dan orang tua siswa untuk merancang skema aksesibilitas terbaik.
                            </p>

                            <div className="space-y-4 pt-2 border-t border-slate-100">
                                <div className="flex items-start gap-3.5">
                                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 border border-blue-200/60 flex items-center justify-center shrink-0">
                                        <Mail className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Email Resmi</div>
                                        <div className="text-xs sm:text-sm font-semibold text-slate-800">kontak@mindclass.id</div>
                                        <div className="text-xs text-slate-500">support@mindclass.id</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 border border-blue-200/60 flex items-center justify-center shrink-0">
                                        <Phone className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Telepon / WhatsApp</div>
                                        <div className="text-xs sm:text-sm font-semibold text-slate-800">+62 812-3456-7890</div>
                                        <div className="text-xs text-slate-500">Senin - Jumat, 08.00 - 17.00 WIB</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 border border-blue-200/60 flex items-center justify-center shrink-0">
                                        <MapPin className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Pusat Riset Edukasi Inklusif</div>
                                        <div className="text-xs sm:text-sm font-semibold text-slate-800">
                                            Kompleks Pendidikan Khusus &amp; Teknologi Asistif
                                        </div>
                                        <div className="text-xs text-slate-500">Indonesia</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Database Live Integration Notice */}
                        <div className="p-4 bg-white border border-slate-200 rounded-xl flex items-center gap-3 text-xs text-slate-700 shadow-xs">
                            <Clock className="w-5 h-5 text-blue-600 shrink-0" />
                            <span>
                                <strong>Integrasi Database MySQL Aktif:</strong> Setiap pesan yang dikirim langsung tersimpan di tabel <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded border text-blue-700">contact_messages</code>.
                            </span>
                        </div>
                    </div>

                    {/* Right Column: The Contact Form */}
                    <div className="lg:col-span-7">
                        <div className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-xs">
                            {/* Success Alert Banner */}
                            {submitSuccess && (
                                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                                    <div className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                        <div className="space-y-1 text-left">
                                            <h4 className="text-sm font-bold text-emerald-900">
                                                Pesan Berhasil Terkirim &amp; Tersimpan!
                                            </h4>
                                            <p className="text-xs text-emerald-800 leading-relaxed">
                                                {submitSuccess.message}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-2 text-right">
                                        <button
                                            type="button"
                                            onClick={() => setSubmitSuccess(null)}
                                            className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline cursor-pointer"
                                        >
                                            Kirim Pesan Lain
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Error Alert Banner */}
                            {generalError && (
                                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-left">
                                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                                    <div className="text-xs text-red-800">
                                        <div className="font-bold">Gagal Mengirimkan Formulir</div>
                                        <div>{generalError}</div>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
                                {/* Name Input */}
                                <div>
                                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Nama Lengkap <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            disabled={isSubmitting}
                                            placeholder="Contoh: Ibu Rina Suryani, S.Pd."
                                            className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white transition-all focus:outline-none focus:ring-2 ${
                                                frontendErrors.name || backendErrors.name
                                                    ? 'border-red-400 focus:ring-red-100'
                                                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                                            }`}
                                        />
                                    </div>
                                    {(frontendErrors.name || backendErrors.name) && (
                                        <p className="mt-1 text-xs text-red-600 font-medium">
                                            {frontendErrors.name || backendErrors.name?.[0]}
                                        </p>
                                    )}
                                </div>

                                {/* Email Input */}
                                <div>
                                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Alamat Email <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            disabled={isSubmitting}
                                            placeholder="contoh: rina.suryani@sekolah.sch.id"
                                            className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white transition-all focus:outline-none focus:ring-2 ${
                                                frontendErrors.email || backendErrors.email
                                                    ? 'border-red-400 focus:ring-red-100'
                                                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                                            }`}
                                        />
                                    </div>
                                    {(frontendErrors.email || backendErrors.email) && (
                                        <p className="mt-1 text-xs text-red-600 font-medium">
                                            {frontendErrors.email || backendErrors.email?.[0]}
                                        </p>
                                    )}
                                </div>

                                {/* Subject Input */}
                                <div>
                                    <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Subjek Pertanyaan <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <BookOpen className="w-4 h-4" />
                                        </div>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            disabled={isSubmitting}
                                            placeholder="Contoh: Permohonan Demo MINDCLASS untuk SLB Negeri"
                                            className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white transition-all focus:outline-none focus:ring-2 ${
                                                frontendErrors.subject || backendErrors.subject
                                                    ? 'border-red-400 focus:ring-red-100'
                                                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                                            }`}
                                        />
                                    </div>
                                    {(frontendErrors.subject || backendErrors.subject) && (
                                        <p className="mt-1 text-xs text-red-600 font-medium">
                                            {frontendErrors.subject || backendErrors.subject?.[0]}
                                        </p>
                                    )}
                                </div>

                                {/* Message Input */}
                                <div>
                                    <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Isi Pesan / Pertanyaan <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <div className="absolute top-3 left-3.5 pointer-events-none text-slate-400">
                                            <MessageSquare className="w-4 h-4" />
                                        </div>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={4}
                                            value={formData.message}
                                            onChange={handleChange}
                                            disabled={isSubmitting}
                                            placeholder="Tuliskan kebutuhan sekolah atau pertanyaan spesifik mengenai metode akses siswa Anda..."
                                            className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white transition-all focus:outline-none focus:ring-2 resize-none ${
                                                frontendErrors.message || backendErrors.message
                                                    ? 'border-red-400 focus:ring-red-100'
                                                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                                            }`}
                                        />
                                    </div>
                                    {(frontendErrors.message || backendErrors.message) && (
                                        <p className="mt-1 text-xs text-red-600 font-medium">
                                            {frontendErrors.message || backendErrors.message?.[0]}
                                        </p>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-3 px-6 rounded-xl font-bold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 disabled:cursor-not-allowed shadow-xs hover:shadow flex items-center justify-center gap-2 transition-all cursor-pointer"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                <span>Sedang Menyimpan ke MySQL Database...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4" />
                                                <span>Kirim Pesan Sekarang</span>
                                            </>
                                        )}
                                    </button>
                                </div>

                                <div className="text-[11px] text-slate-500 text-center">
                                    Data Anda dilindungi dan hanya digunakan untuk keperluan komunikasi edukatif MINDCLASS.
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
