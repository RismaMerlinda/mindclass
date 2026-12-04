import React from 'react';
import { Gamepad2, Layers, BarChart3, LineChart, ShieldAlert, CheckCircle2, Sparkles, RefreshCw, Maximize2, Hand, Volume2, Clock, Target, HeartHandshake } from 'lucide-react';
import Reveal from './common/Reveal';
import FloatingEduShapes from './common/FloatingEduShapes';

export default function Features() {
    const featuresList = [
        {
            icon: Gamepad2,
            iconBg: 'bg-sky-50 text-blue-600 border-sky-200/80',
            pillBg: 'bg-sky-50 text-blue-700 border-sky-200',
            borderColor: 'hover:border-blue-300',
            title: '1. Generasi Game Adaptif',
            subtitle: 'Otomasi Ragam Permainan Edukatif',
            description:
                'Memungkinkan guru mengembangkan satu materi pembelajaran menjadi berbagai variasi permainan edukatif dengan penyesuaian ukuran tombol, interaksi satu tangan, dan instruksi audio.',
            bullets: [
                'Variasi visual & mekanisme dari satu bank materi ajar',
                'Penyesuaian ukuran tombol, mode satu tangan & instruksi audio',
                'Tingkat kesulitan adaptif yang ramah kognisi anak',
            ],
        },
        {
            icon: Layers,
            iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
            pillBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
            borderColor: 'hover:border-indigo-300',
            title: '2. Metode Akses Multi-Modal',
            subtitle: '5 Pilihan Interaksi Multi-Modal',
            description:
                'Menyediakan pilihan metode akses interaktif yang dapat dipilih sesuai kemampuan gerak anak: Sentuh Standar, Sentuh Tombol Besar, Interaksi Satu Tangan, Pengenalan Gestur Tangan, dan Instruksi Audio.',
            bullets: [
                'Target sentuhan yang diperbesar hingga 88px (Tombol Besar)',
                'Dukungan navigasi satu tangan (Mode Satu Tangan)',
                'Instruksi berbasis audio & deteksi gestur tangan',
            ],
        },
        {
            icon: BarChart3,
            iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
            pillBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            borderColor: 'hover:border-emerald-300',
            title: '3. Siklus Verifikasi Akses Belajar',
            subtitle: 'Evaluasi Kesesuaian Metode Akses',
            description:
                'Mengevaluasi kesesuaian metode akses secara berkelanjutan berdasarkan ketepatan jawaban, waktu respons, kesalahan interaksi, dan kebutuhan bantuan anak selama proses pembelajaran.',
            bullets: [
                'Analisis ketepatan jawaban & waktu respons anak secara objektif',
                'Pemantauan kesalahan interaksi (salah ketuk) dan kebutuhan bantuan',
                'Rekomendasi penyesuaian metode akses terbaik bagi tiap siswa',
            ],
        },
        {
            icon: LineChart,
            iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
            pillBg: 'bg-amber-50 text-amber-700 border-amber-200',
            borderColor: 'hover:border-amber-300',
            title: '4. Pemantauan Belajar Siswa',
            subtitle: 'Pelacakan Aktivitas & Perkembangan',
            description:
                'Membantu guru memantau aktivitas dan perkembangan pembelajaran siswa dari waktu ke waktu secara komprehensif, mencatat kemajuan belajar materi dan adaptasi motorik anak secara berkala.',
            bullets: [
                'Catatan sesi belajar & keterlibatan siswa',
                'Visualisasi grafik perkembangan ketuntasan materi',
                'Laporan ringkas yang dapat dibagikan kepada orang tua',
            ],
        },
    ];

    return (
        <section id="features" className="py-20 lg:py-24 bg-white relative border-y border-slate-200/80 overflow-hidden">
            {/* Subtle decorative glow */}
            <div className="absolute top-14 left-12 w-40 h-40 rounded-full bg-blue-100/50 blur-2xl pointer-events-none" aria-hidden="true" />
            <div className="absolute bottom-14 right-12 w-44 h-44 rounded-full bg-sky-100/50 blur-2xl pointer-events-none" aria-hidden="true" />
            <FloatingEduShapes variant="features" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <Reveal className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Satu Materi Jadi Berbagai{' '}
                        <span className="text-blue-600">Game Seru yang Ramah Motorik!</span>
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        Dirancang khusus untuk mendukung pendidikan inklusif anak Cerebral Palsy di Sekolah Luar Biasa (SLB) dan sekolah inklusi.
                    </p>
                </Reveal>

                {/* Illustrated Core Innovation Showcase (GenKiddo-inspired visual storytelling) */}
                <div className="space-y-8 mb-14">
                    {/* Showcase 1: Adaptive Game Generation */}
                    <Reveal>
                        <div className="bg-white border-2 border-blue-100 rounded-3xl p-6 sm:p-8 shadow-sm grid lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-6 flex justify-center">
                                <div className="bg-gradient-to-br from-sky-50 via-blue-50/60 to-amber-50/40 rounded-3xl p-3 sm:p-4 w-full flex justify-center border border-blue-100/70">
                                    <img
                                        src="/images/feature-adaptive-game.png"
                                        alt="Ilustrasi Adaptive Game Generation: satu materi belajar berubah menjadi game tombol besar, satu tangan, dan instruksi audio"
                                        width="1024"
                                        height="768"
                                        className="w-full max-w-[480px] h-auto object-contain drop-shadow-md mc-float-slow select-none"
                                    />
                                </div>
                            </div>
                            <div className="lg:col-span-6 space-y-4 text-left">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-blue-700 text-xs font-bold">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    <span>Inovasi Inti 01</span>
                                </span>
                                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                                    Generasi Game Adaptif
                                </h3>
                                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                    Guru cukup membuat <strong>satu materi pembelajaran</strong>, lalu MINDCLASS mengembangkannya menjadi berbagai variasi permainan edukatif yang otomatis menyesuaikan kondisi fisik siswa:
                                </p>
                                <div className="flex flex-wrap gap-2 pt-1">
                                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-800">
                                        <Maximize2 className="w-3.5 h-3.5 text-blue-600" />
                                        <span>Penyesuaian Ukuran Tombol</span>
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                                        <Hand className="w-3.5 h-3.5 text-emerald-600" />
                                        <span>Interaksi Satu Tangan</span>
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800">
                                        <Volume2 className="w-3.5 h-3.5 text-amber-600" />
                                        <span>Instruksi Audio</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* Showcase 2: Learning Access Verification Loop */}
                    <Reveal delay={80}>
                        <div className="bg-white border-2 border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-sm grid lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-6 space-y-4 text-left order-2 lg:order-1">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                                    <RefreshCw className="w-3.5 h-3.5" />
                                    <span>Inovasi Inti 02</span>
                                </span>
                                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                                    Siklus Verifikasi Akses Belajar
                                </h3>
                                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                    Siklus evaluasi berkelanjutan yang membantu guru menilai apakah metode akses yang digunakan sudah benar-benar nyaman dan efektif bagi anak, berdasarkan 4 indikator utama:
                                </p>
                                <div className="grid grid-cols-2 gap-2.5 pt-1">
                                    <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 text-xs font-bold text-emerald-900 flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                        <span>Ketepatan Jawaban</span>
                                    </div>
                                    <div className="p-3 rounded-2xl bg-sky-50/80 border border-sky-200/70 text-xs font-bold text-sky-900 flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                                        <span>Waktu Respons</span>
                                    </div>
                                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs font-bold text-amber-900 flex items-center gap-2">
                                        <Target className="w-4 h-4 text-amber-600 shrink-0" />
                                        <span>Kesalahan Interaksi</span>
                                    </div>
                                    <div className="p-3 rounded-2xl bg-violet-50/80 border border-violet-200/70 text-xs font-bold text-violet-900 flex items-center gap-2">
                                        <HeartHandshake className="w-4 h-4 text-violet-600 shrink-0" />
                                        <span>Kebutuhan Bantuan Anak</span>
                                    </div>
                                </div>
                            </div>
                            <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
                                <div className="bg-gradient-to-br from-emerald-50/60 via-sky-50/70 to-blue-50/50 rounded-3xl p-3 sm:p-4 w-full flex justify-center border border-emerald-100/70">
                                    <img
                                        src="/images/feature-verification-loop.png"
                                        alt="Ilustrasi Learning Access Verification Loop: siklus evaluasi ketepatan jawaban, waktu respons, kesalahan interaksi, dan kebutuhan bantuan anak"
                                        width="1024"
                                        height="1024"
                                        className="w-full max-w-[420px] h-auto object-contain drop-shadow-md mc-float select-none"
                                    />
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>

                {/* 4 Feature Cards Grid */}
                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                    {featuresList.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <Reveal key={index} delay={index * 80}>
                                <div
                                    className={`h-full bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 ${item.borderColor} shadow-xs hover:shadow-lg hover:shadow-blue-900/5 mc-card-lift flex flex-col justify-between group`}
                                >
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div
                                                className={`w-13 h-13 rounded-2xl ${item.iconBg} border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 group-active:scale-95 relative`}
                                            >
                                                <Icon className="w-6 h-6" />
                                                <span
                                                    className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-white border border-current opacity-80"
                                                    aria-hidden="true"
                                                />
                                            </div>
                                            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${item.pillBg}`}>
                                                Modul 0{index + 1}
                                            </span>
                                        </div>

                                        <div>
                                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs font-semibold text-blue-600 mt-0.5">{item.subtitle}</p>
                                        </div>

                                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>

                                        <div className="pt-3 space-y-2 border-t border-slate-100">
                                            {item.bullets.map((bullet, bIdx) => (
                                                <div key={bIdx} className="flex items-center gap-2 text-xs text-slate-700">
                                                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                                                    <span>{bullet}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>

                {/* Important Non-Medical Disclaimer Banner */}
                <Reveal delay={100}>
                    <div className="mt-12 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200/60">
                            <ShieldAlert className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5 text-left">
                            <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                                Pemberitahuan Batasan Pedagogik (Non-Medis)
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                MINDCLASS adalah platform asistif edukasi untuk mendukung akses belajar siswa dan{' '}
                                <strong>bukan merupakan alat diagnosis medis</strong>. Data interaksi pembelajaran berfungsi sebagai
                                referensi observasi pengajaran bagi guru dan orang tua, bukan untuk menegakkan diagnosis klinis
                                kondisi Cerebral Palsy.
                            </p>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
