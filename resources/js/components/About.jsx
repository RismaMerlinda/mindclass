import React, { useState } from 'react';
import { Heart, Users, Lightbulb, Compass, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import Reveal from './common/Reveal';
import Mascot from './common/Mascot';
import FloatingEduShapes from './common/FloatingEduShapes';

export default function About({ onNavigate }) {
    const [robotBubble, setRobotBubble] = useState('Hai! Aku Mindi, robot pendamping MINDCLASS');
    const pillars = [
        {
            icon: Lightbulb,
            title: 'Generasi Game Adaptif',
            desc: 'Mengubah satu materi belajar menjadi variasi permainan edukatif dengan ukuran tombol, interaksi satu tangan, dan instruksi audio.',
            badgeBg: 'bg-sky-100 text-blue-700',
        },
        {
            icon: Compass,
            title: 'Aksesibel & Fleksibel',
            desc: 'Menyesuaikan antarmuka belajar dengan kemampuan motorik dan kebutuhan belajar tiap anak Cerebral Palsy.',
            badgeBg: 'bg-emerald-100 text-emerald-700',
        },
        {
            icon: Award,
            title: 'Kemandirian Siswa',
            desc: 'Membangun rasa percaya diri anak dalam menyelesaikan tugas dan permainan edukatif secara mandiri dan ceria.',
            badgeBg: 'bg-amber-100 text-amber-700',
        },
        {
            icon: Users,
            title: 'Siklus Verifikasi Objektif',
            desc: 'Mengevaluasi kesesuaian metode akses berdasarkan ketepatan jawaban, waktu respons, kesalahan interaksi, dan kebutuhan bantuan.',
            badgeBg: 'bg-violet-100 text-violet-700',
        },
    ];

    return (
        <section id="about" className="py-20 lg:py-24 bg-[#F5FAFF]/70 border-t border-blue-100/70 relative overflow-hidden">
            {/* Subtle decorative pastel shapes */}
            <div className="absolute top-12 right-8 w-40 h-40 rounded-full bg-sky-50/90 blur-2xl pointer-events-none" aria-hidden="true" />
            <div className="absolute bottom-12 left-8 w-44 h-44 rounded-full bg-blue-50/70 blur-2xl pointer-events-none" aria-hidden="true" />
            <FloatingEduShapes variant="about" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* 3 Key Highlights + Robot Mascot Companion Strip (Keeps Robot Mascot Prominent on Home!) */}
                <Reveal className="mb-14 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-blue-100 shadow-2xs mc-card-lift">
                            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                            <div>
                                <div className="text-sm font-bold text-slate-900">5 Metode Akses</div>
                                <div className="text-xs text-slate-600">Sentuh, tombol besar, satu tangan, gestur &amp; audio</div>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-blue-100 shadow-2xs mc-card-lift">
                            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                            <div>
                                <div className="text-sm font-bold text-slate-900">Generasi Game Adaptif</div>
                                <div className="text-xs text-slate-600">1 materi ajar ke ragam permainan edukatif adaptif</div>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-blue-100 shadow-2xs mc-card-lift">
                            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                            <div>
                                <div className="text-sm font-bold text-slate-900">Siklus Verifikasi Akses</div>
                                <div className="text-xs text-slate-600">Evaluasi objektif kesesuaian akses tiap anak</div>
                            </div>
                        </div>
                    </div>

                    {/* Interactive Robot Mindi Mascot Banner */}
                    <div className="bg-white border-2 border-blue-100 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <Mascot
                                mood="waving"
                                size="sm"
                                onInteract={() => setRobotBubble('Klik tombol di kanan untuk coba 1x simulasi gratis!')}
                            />
                            <div className="text-center sm:text-left">
                                <div className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                                    Maskot Robot Pintar MINDCLASS
                                </div>
                                <div className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                                    {robotBubble}
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Coba simulasi mesin adaptif secara gratis (1x pemakaian per email) di halaman khusus demo.
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => (onNavigate ? onNavigate('/demo') : (window.location.href = '/demo'))}
                            className="group shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-[0_4px_0_0_#1d4ed8] mc-btn-interactive cursor-pointer"
                        >
                            <span>Buka Simulasi Gratis (1x)</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </Reveal>

                {/* Section Header */}
                <Reveal className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
                        Kenapa MINDCLASS?
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Setiap Anak Berhak Belajar dengan{' '}
                        <span className="text-blue-600">Nyaman dan Percaya Diri!</span>
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        MINDCLASS adalah inovasi platform pembelajaran berbasis web yang dirancang khusus untuk mendukung pendidikan inklusif anak Cerebral Palsy dengan kemampuan dan kebutuhan belajar yang beragam.
                    </p>
                </Reveal>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    {/* Left Visual Showcase: Custom Storybook Illustration + Fact Box */}
                    <Reveal direction="left" className="lg:col-span-5 space-y-5">
                        {/* Illustrated Storybook Card */}
                        <div className="bg-gradient-to-b from-sky-50 via-blue-50/60 to-white border-2 border-blue-100 rounded-3xl p-4 sm:p-5 shadow-md shadow-blue-900/5 relative overflow-hidden">
                            <div className="relative flex justify-center">
                                <img
                                    src="/images/about-inclusive-cp.png"
                                    alt="Guru mendampingi anak dengan Cerebral Palsy belajar ceria menggunakan tablet adaptif MINDCLASS"
                                    width="1024"
                                    height="768"
                                    className="w-full max-w-[460px] h-auto object-contain drop-shadow-md mc-float-slow select-none"
                                />
                            </div>

                            <div className="mt-4 bg-blue-600 text-white p-5 rounded-2xl shadow-sm space-y-2 relative z-10">
                                <div className="flex items-center gap-2 text-xs font-bold text-blue-100 uppercase tracking-wide">
                                    <Heart className="w-4 h-4 text-white fill-white/30" />
                                    <span>Pendidikan yang Memahami Kebutuhan Akses</span>
                                </div>
                                <p className="text-blue-50 text-xs sm:text-sm leading-relaxed">
                                    "Bukan materi pelajaran yang diturunkan standarnya, melainkan pintu masuk dan interaksi belajarnya yang dibuka seluas-luasnya."
                                </p>
                            </div>
                        </div>
                    </Reveal>

                    {/* Explanatory Text & Value Points */}
                    <Reveal direction="right" delay={80} className="lg:col-span-7 space-y-6">
                        <div className="space-y-4 text-slate-600 leading-relaxed">
                            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                                Setiap Anak Unik, Cara Berinteraksinya Pun Beragam
                            </h3>
                            <p>
                                Sebagian siswa dengan Cerebral Palsy memiliki keterbatasan kontrol motorik halus untuk mengetuk tombol kecil di layar sentuh standar, sementara sebagian lain lebih nyaman dengan target tombol berukuran besar, interaksi satu tangan, atau instruksi audio.
                            </p>
                            <p>
                                Melalui <strong className="text-slate-900">Generasi Game Adaptif</strong> (<em>Adaptive Game Generation</em>), guru dapat mengembangkan satu materi pembelajaran menjadi berbagai variasi permainan edukatif yang disesuaikan. Lalu melalui <strong className="text-slate-900">Siklus Verifikasi Akses Belajar</strong> (<em>Learning Access Verification Loop</em>), platform mengevaluasi kesesuaian metode akses berdasarkan ketepatan jawaban, waktu respons, kesalahan interaksi, dan kebutuhan bantuan anak selama belajar.
                            </p>
                        </div>

                        {/* 4 Core Pillars */}
                        <div className="grid sm:grid-cols-2 gap-4 pt-2">
                            {pillars.map((pillar, index) => {
                                const Icon = pillar.icon;
                                return (
                                    <div
                                        key={index}
                                        className="group p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-blue-300 hover:shadow-sm mc-card-lift"
                                    >
                                        <div className="flex items-center gap-3 mb-2">
                                            <div
                                                className={`w-9 h-9 rounded-xl ${pillar.badgeBg} flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3`}
                                            >
                                                <Icon className="w-4 h-4" />
                                            </div>
                                            <h4 className="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition-colors">
                                                {pillar.title}
                                            </h4>
                                        </div>
                                        <p className="text-xs text-slate-500 leading-relaxed">{pillar.desc}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
