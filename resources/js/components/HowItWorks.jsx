import React, { useState } from 'react';
import { FileEdit, LayoutGrid, Cpu, Send, PlayCircle, ClipboardCheck, ArrowRight } from 'lucide-react';
import Reveal from './common/Reveal';
import FloatingEduShapes from './common/FloatingEduShapes';

export default function HowItWorks() {
    const [activeStep, setActiveStep] = useState(null);

    const steps = [
        {
            number: '01',
            role: 'Guru',
            roleColor: 'bg-blue-50 text-blue-700 border-blue-200',
            icon: FileEdit,
            title: 'Guru membuat materi pembelajaran',
            desc: 'Guru memasukkan materi ajar, seperti teks ringkas, konsep gambar, atau pertanyaan kosakata yang sesuai topik kurikulum.',
        },
        {
            number: '02',
            role: 'Guru',
            roleColor: 'bg-sky-50 text-sky-700 border-sky-200',
            icon: LayoutGrid,
            title: 'Guru memilih templat permainan',
            desc: 'Guru memilih pola permainan yang diinginkan (pilihan ganda adaptif, pencocokan angka/gambar, atau kelompok objek).',
        },
        {
            number: '03',
            role: 'Sistem MINDCLASS',
            roleColor: 'bg-violet-50 text-violet-700 border-violet-200',
            icon: Cpu,
            title: 'MINDCLASS menghasilkan variasi adaptif',
            desc: 'Mesin adaptif secara cerdas menyusun variasi ukuran tombol, kontras warna, orientasi tata letak, dan mode audio dari materi yang sama.',
        },
        {
            number: '04',
            role: 'Guru',
            roleColor: 'bg-amber-50 text-amber-700 border-amber-200',
            icon: Send,
            title: 'Guru menugaskan permainan ke siswa',
            desc: 'Guru mengaitkan materi game yang sudah terpersonalisasi ke profil masing-masing siswa dengan pengaturan metode akses yang sesuai.',
        },
        {
            number: '05',
            role: 'Siswa CP',
            roleColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            icon: PlayCircle,
            title: 'Siswa bermain dan belajar dengan nyaman',
            desc: 'Siswa memainkan game interaktif di Dunia Petualangan MINDCLASS menggunakan metode akses pilihan mereka dengan tempo yang nyaman.',
        },
        {
            number: '06',
            role: 'Guru',
            roleColor: 'bg-blue-50 text-blue-700 border-blue-200',
            icon: ClipboardCheck,
            title: 'Guru meninjau hasil belajar & interaksi',
            desc: 'Guru melihat ringkasan akurasi, waktu respon belajar, dan kenyamanan metode akses untuk mengoptimalkan sesi pembelajaran berikutnya.',
        },
    ];

    return (
        <section id="how-it-works" className="py-20 lg:py-24 bg-[#F5FAFF]/70 relative overflow-hidden">
            <FloatingEduShapes variant="howItWorks" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <Reveal className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
                        Alur Penggunaan
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Dari Materi Guru hingga Evaluasi Anak dalam{' '}
                        <span className="text-blue-600">6 Langkah Mudah!</span>
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        Alur terintegrasi dari persiapan materi ajar oleh guru, generasi game adaptif, hingga siklus verifikasi kenyamanan belajar siswa.
                    </p>
                </Reveal>

                {/* Steps Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {steps.map((step, idx) => {
                        const Icon = step.icon;
                        const isActive = activeStep === idx;
                        return (
                            <Reveal key={idx} delay={idx * 75}>
                                <div
                                    onMouseEnter={() => setActiveStep(idx)}
                                    onMouseLeave={() => setActiveStep(null)}
                                    className={`h-full bg-white border rounded-3xl p-6 sm:p-7 relative hover:shadow-lg hover:shadow-blue-900/5 mc-card-lift flex flex-col justify-between group ${
                                        isActive ? 'border-blue-400 ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-300'
                                    }`}
                                >
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-3xl font-extrabold text-blue-200 group-hover:text-blue-500 transition-colors">
                                                {step.number}
                                            </span>
                                            <span
                                                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${step.roleColor}`}
                                            >
                                                Peran: {step.role}
                                            </span>
                                        </div>

                                        <div className="w-12 h-12 rounded-2xl bg-white text-blue-600 shadow-xs border border-slate-200 flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600">
                                            <Icon className="w-5 h-5" />
                                        </div>

                                        <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                                            {step.title}
                                        </h3>

                                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                            {step.desc}
                                        </p>
                                    </div>

                                    <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between text-xs text-blue-600 font-semibold">
                                        <span>Langkah {idx + 1} dari 6</span>
                                        {idx < 5 && (
                                            <ArrowRight className="w-4 h-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-blue-600" />
                                        )}
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>

                {/* Bottom Callout */}
                <Reveal delay={120}>
                    <div className="mt-12 p-6 bg-gradient-to-r from-blue-50/90 via-sky-50/80 to-blue-50/90 border border-blue-200 rounded-2xl text-center max-w-3xl mx-auto shadow-xs">
                        <p className="text-xs sm:text-sm font-semibold text-blue-900">
                            "Dengan otomatisasi adaptif, guru menghemat waktu persiapan hingga 75% sambil memastikan setiap anak mendapatkan perlakuan akses yang tepat."
                        </p>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
