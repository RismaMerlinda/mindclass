import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2, Sliders, Volume2, MousePointer2, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function Hero() {
    const [activeAccessDemo, setActiveAccessDemo] = useState('large-button');

    const scrollTo = (e, id) => {
        e.preventDefault();
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="home" className="relative pt-32 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/40 via-[#F8FAFC] to-[#F8FAFC]">
            {/* Background Subtle Radial Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
                <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl" />
                <div className="absolute top-36 right-1/4 w-[400px] h-[400px] bg-sky-100/40 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    {/* Left Column: Headlines & CTA */}
                    <div className="lg:col-span-7 text-center lg:text-left space-y-6">
                        {/* Tagline Badge */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200/80 shadow-xs">
                            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                            <span className="text-xs font-bold text-blue-900 tracking-wide uppercase">
                                Adaptive Edutech &bull; Cerebral Palsy Inclusive Platform
                            </span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                            Learning Without Limits, <br className="hidden sm:inline" />
                            <span className="text-blue-600">
                                Growing With Confidence.
                            </span>
                        </h1>

                        {/* Subheadline */}
                        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                            MINDCLASS membantu guru menciptakan pengalaman belajar yang adaptif dan inklusif
                            melalui permainan edukatif multi-akses yang dapat disesuaikan dengan kebutuhan fisik setiap anak.
                        </p>

                        {/* CTA Buttons */}
                        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                            <a
                                href="#contact"
                                onClick={(e) => scrollTo(e, '#contact')}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl shadow-xs hover:shadow transition-all"
                            >
                                Mulai Eksplorasi
                                <ArrowRight className="w-4 h-4" />
                            </a>
                            <a
                                href="#features"
                                onClick={(e) => scrollTo(e, '#features')}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-xs hover:shadow transition-all"
                            >
                                <Sparkles className="w-4 h-4 text-blue-600" />
                                Lihat Fitur Utama
                            </a>
                        </div>

                        {/* Key Highlights */}
                        <div className="pt-6 border-t border-slate-200 grid grid-cols-3 gap-4 text-left">
                            <div className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                <div>
                                    <div className="text-xs sm:text-sm font-bold text-slate-900">5 Metode Akses</div>
                                    <div className="text-[11px] text-slate-500">Sentuh, audio & gesture</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                <div>
                                    <div className="text-xs sm:text-sm font-bold text-slate-900">Otomasi Cerdas</div>
                                    <div className="text-[11px] text-slate-500">1 materi ke ragam game</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                <div>
                                    <div className="text-xs sm:text-sm font-bold text-slate-900">Verifikasi Belajar</div>
                                    <div className="text-[11px] text-slate-500">Evaluasi akses objektif</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Adaptive Game Simulator Card */}
                    <div className="lg:col-span-5">
                        <div className="relative mx-auto max-w-md lg:max-w-none">
                            {/* Decorative badge */}
                            <div className="absolute -top-3.5 -right-2 bg-blue-700 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-sm z-20 flex items-center gap-1.5">
                                <HeartHandshake className="w-3.5 h-3.5" />
                                <span>Pendidik Inklusif</span>
                            </div>

                            {/* Main Card */}
                            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-5">
                                {/* Header of Simulator */}
                                <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                                        <span className="text-xs font-semibold text-slate-600 ml-1.5">
                                            MINDCLASS Engine Preview
                                        </span>
                                    </div>
                                    <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                                        Materi: Kosakata Hewan
                                    </span>
                                </div>

                                {/* Simulator Control: Switch Access Method */}
                                <div>
                                    <div className="text-xs font-semibold text-slate-600 mb-2 flex items-center justify-between">
                                        <span>Simulasi Metode Akses:</span>
                                        <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wide">Live Demo</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl">
                                        <button
                                            type="button"
                                            onClick={() => setActiveAccessDemo('standard')}
                                            className={`text-xs py-1.5 px-2 font-medium rounded-lg transition-all flex items-center justify-center gap-1 ${
                                                activeAccessDemo === 'standard'
                                                    ? 'bg-white text-blue-700 shadow-xs font-bold'
                                                    : 'text-slate-600 hover:text-slate-900'
                                            }`}
                                        >
                                            <MousePointer2 className="w-3 h-3" />
                                            Standar
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setActiveAccessDemo('large-button')}
                                            className={`text-xs py-1.5 px-2 font-medium rounded-lg transition-all flex items-center justify-center gap-1 ${
                                                activeAccessDemo === 'large-button'
                                                    ? 'bg-white text-blue-700 shadow-xs font-bold'
                                                    : 'text-slate-600 hover:text-slate-900'
                                            }`}
                                        >
                                            <Sliders className="w-3 h-3" />
                                            Tombol Besar
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setActiveAccessDemo('audio')}
                                            className={`text-xs py-1.5 px-2 font-medium rounded-lg transition-all flex items-center justify-center gap-1 ${
                                                activeAccessDemo === 'audio'
                                                    ? 'bg-white text-blue-700 shadow-xs font-bold'
                                                    : 'text-slate-600 hover:text-slate-900'
                                            }`}
                                        >
                                            <Volume2 className="w-3 h-3" />
                                            Audio
                                        </button>
                                    </div>
                                </div>

                                {/* Simulated Game Interface */}
                                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 text-center space-y-4">
                                    <div className="text-[11px] uppercase font-extrabold text-blue-600 tracking-wider">
                                        Tebak Suara &amp; Gambar
                                    </div>

                                    {/* Question Card */}
                                    <div className="bg-white rounded-xl p-4 shadow-xs border border-slate-200 flex flex-col items-center justify-center">
                                        <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center text-3xl mb-2">
                                            🐘
                                        </div>
                                        <p className="font-bold text-slate-800 text-sm">
                                            "Manakah hewan dengan belalai panjang?"
                                        </p>
                                        {activeAccessDemo === 'audio' && (
                                            <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-blue-700 bg-blue-100/70 px-3 py-0.5 rounded-full">
                                                <Volume2 className="w-3.5 h-3.5" />
                                                <span>Instruksi suara: "Pilih hewan nomor 1 atau 2"</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Adaptive Answers based on selected mode */}
                                    {activeAccessDemo === 'standard' && (
                                        <div className="grid grid-cols-2 gap-2">
                                            <button className="py-2.5 px-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold rounded-xl text-center">
                                                A. Jerapah 🦒
                                            </button>
                                            <button className="py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl text-center shadow-xs">
                                                B. Gajah 🐘 (Benar)
                                            </button>
                                        </div>
                                    )}

                                    {activeAccessDemo === 'large-button' && (
                                        <div className="grid grid-cols-1 gap-2.5">
                                            <button className="py-3 px-4 bg-white border border-slate-200 text-slate-800 text-sm font-bold rounded-xl hover:bg-slate-50 flex items-center justify-between">
                                                <span>1. Jerapah 🦒</span>
                                                <span className="text-[11px] text-slate-400 font-normal">Target Luas</span>
                                            </button>
                                            <button className="py-3.5 px-4 bg-blue-600 text-white text-sm font-extrabold rounded-xl shadow-xs flex items-center justify-between ring-2 ring-blue-300">
                                                <span>2. Gajah 🐘</span>
                                                <span className="text-[11px] bg-blue-700 px-2 py-0.5 rounded-md">84px Target Area</span>
                                            </button>
                                        </div>
                                    )}

                                    {activeAccessDemo === 'audio' && (
                                        <div className="grid grid-cols-2 gap-2.5">
                                            <button className="py-3.5 px-3 bg-white border border-slate-200 text-slate-800 text-xs font-bold rounded-xl flex flex-col items-center gap-1">
                                                <Volume2 className="w-4 h-4 text-blue-600" />
                                                <span>Opsi 1 (Jerapah)</span>
                                            </button>
                                            <button className="py-3.5 px-3 bg-blue-600 text-white text-xs font-bold rounded-xl flex flex-col items-center gap-1 shadow-xs">
                                                <Volume2 className="w-4 h-4 text-white" />
                                                <span>Opsi 2 (Gajah ✓)</span>
                                            </button>
                                        </div>
                                    )}

                                    <div className="text-[11px] text-slate-500">
                                        Antarmuka beradaptasi otomatis sesuai konfigurasi guru tanpa mengubah materi inti.
                                    </div>
                                </div>

                                {/* Verification Feedback pill */}
                                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                                    <div className="flex items-center gap-2">
                                        <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                                            <ShieldCheck className="w-4 h-4" />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-xs font-bold text-slate-800">Verifikasi Akses Belajar</div>
                                            <div className="text-[10px] text-slate-500">Telemetri waktu respon &amp; akurasi input anak</div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                        94% Optimal
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
