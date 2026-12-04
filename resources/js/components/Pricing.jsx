import React from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import Reveal from './common/Reveal';
import FloatingEduShapes from './common/FloatingEduShapes';

export default function Pricing({ onSelectPlan }) {
    const plans = [
        {
            name: 'Uji Coba Gratis',
            badge: 'Evaluasi Guru',
            price: 'Rp 0',
            period: '/ 14 hari',
            description: 'Cocok untuk guru individu atau orang tua yang ingin menguji coba efektivitas adaptasi interaksi.',
            features: [
                'Hingga 3 profil siswa CP',
                'Akses ke 3 templat game adaptif',
                'Metode Sentuh Standar & Tombol Besar',
                'Laporan ringkas interaksi belajar',
                'Dukungan komunitas pendidik inklusif',
            ],
            cta: 'Mulai Uji Coba Gratis',
            popular: false,
            planKey: 'Uji Coba Gratis',
        },
        {
            name: 'Paket Sekolah',
            badge: 'Rekomendasi Utama SLB',
            price: 'Rp 450.000',
            period: '/ sekolah / bulan',
            description: 'Solusi lengkap untuk Sekolah Luar Biasa (SLB) dan Sekolah Penyelenggara Pendidikan Inklusif (SPPI).',
            features: [
                'Siswa dan guru tanpa batas',
                'Seluruh 5 templat game edukatif adaptif',
                'Semua 5 metode akses interaktif (Sentuh, Gestur, Audio)',
                'Modul Siklus Verifikasi Akses Belajar lengkap',
                'Dasbor pemantauan siswa & ekspor laporan interaksi',
                'Sesi pendampingan & pelatihan guru pendamping',
            ],
            cta: 'Pilih Paket Sekolah',
            popular: true,
            planKey: 'Paket Sekolah (SLB / Inklusi)',
        },
        {
            name: 'Paket Keluarga',
            badge: 'Pendampingan Rumah',
            price: 'Rp 95.000',
            period: '/ bulan',
            description: 'Dirancang untuk orang tua dan terapis guna melanjutkan aktivitas stimulasi belajar di rumah.',
            features: [
                'Hingga 2 profil anak',
                'Sinkronisasi materi dari guru di sekolah',
                'Pilihan metode akses ramah gawai rumah',
                'Catatan waktu latihan & respons belajar',
                'Panduan aktivitas interaktif orang tua',
            ],
            cta: 'Pilih Paket Keluarga',
            popular: false,
            planKey: 'Paket Keluarga (Rumah)',
        },
    ];

    const handlePlanClick = (e, planKey) => {
        e.preventDefault();
        if (onSelectPlan) {
            onSelectPlan(planKey);
        }
        const contactSection = document.querySelector('#contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="pricing" className="py-20 lg:py-24 bg-[#F5FAFF]/70 border-t border-blue-100/70 relative overflow-hidden">
            <FloatingEduShapes variant="pricing" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <Reveal className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
                        Pilihan Paket
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Paket Fleksibel untuk{' '}
                        <span className="text-blue-600">Sekolah Inklusi, SLB &amp; Keluarga</span>
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        Solusi terjangkau untuk menghadirkan pengalaman belajar adaptif yang setara bagi setiap anak.
                    </p>
                    <div className="inline-block text-xs text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full font-medium">
                        *Catatan: Informasi harga merupakan placeholder skema layanan. Pembayaran langsung belum diaktifkan pada tahap ini.
                    </div>
                </Reveal>

                {/* Pricing Cards Grid */}
                <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
                    {plans.map((plan, idx) => (
                        <Reveal key={idx} delay={idx * 90} className="flex">
                            <div
                                className={`w-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between mc-card-lift relative group ${
                                    plan.popular
                                        ? 'bg-slate-900 text-white shadow-xl shadow-blue-900/15 border-2 border-blue-600 ring-4 ring-blue-100/60'
                                        : 'bg-white border border-slate-200 text-slate-900 hover:border-blue-300 shadow-xs hover:shadow-lg hover:shadow-blue-900/5'
                                }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-bold px-3.5 py-1 rounded-full shadow-xs uppercase tracking-wider flex items-center gap-1.5">
                                        <Sparkles className="w-3.5 h-3.5" />
                                        <span>Paling Populer</span>
                                    </div>
                                )}

                                <div className="space-y-6">
                                    <div>
                                        <span
                                            className={`text-xs font-bold px-2.5 py-0.5 rounded-md border ${
                                                plan.popular
                                                    ? 'bg-white/10 text-blue-300 border-white/20'
                                                    : 'bg-blue-50 text-blue-700 border-blue-200'
                                            }`}
                                        >
                                            {plan.badge}
                                        </span>
                                        <h3 className="text-xl sm:text-2xl font-bold mt-3 tracking-tight">{plan.name}</h3>
                                        <p
                                            className={`text-xs mt-1.5 leading-relaxed ${
                                                plan.popular ? 'text-slate-300' : 'text-slate-500'
                                            }`}
                                        >
                                            {plan.description}
                                        </p>
                                    </div>

                                    <div className="pt-2 pb-4 border-b border-slate-200/20">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                                                {plan.price}
                                            </span>
                                            <span
                                                className={`text-xs ${
                                                    plan.popular ? 'text-slate-400' : 'text-slate-500'
                                                }`}
                                            >
                                                {plan.period}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Features List */}
                                    <div className="space-y-3">
                                        <div
                                            className={`text-xs font-bold uppercase tracking-wider ${
                                                plan.popular ? 'text-blue-300' : 'text-slate-500'
                                            }`}
                                        >
                                            Fasilitas Termasuk:
                                        </div>
                                        <div className="space-y-2.5">
                                            {plan.features.map((feat, fIdx) => (
                                                <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                                                    <div
                                                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 ${
                                                            plan.popular
                                                                ? 'bg-blue-500 text-white'
                                                                : 'bg-blue-50 text-blue-600 border border-blue-200'
                                                        }`}
                                                    >
                                                        <Check className="w-3 h-3 stroke-[2.5]" />
                                                    </div>
                                                    <span className={plan.popular ? 'text-slate-200' : 'text-slate-700'}>
                                                        {feat}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* CTA Button */}
                                <div className="pt-8">
                                    <button
                                        type="button"
                                        onClick={(e) => handlePlanClick(e, plan.planKey)}
                                        className={`group/btn w-full py-3.5 px-5 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 mc-btn-interactive cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                                            plan.popular
                                                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_4px_0_0_#1d4ed8]'
                                                : 'bg-slate-900 hover:bg-slate-800 text-white shadow-xs'
                                        }`}
                                    >
                                        <span>{plan.cta}</span>
                                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                                    </button>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
