import React from 'react';
import { FileEdit, LayoutGrid, Cpu, Send, PlayCircle, ClipboardCheck, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
    const steps = [
        {
            number: '01',
            role: 'Guru',
            roleColor: 'bg-blue-50 text-blue-700 border-blue-200',
            icon: FileEdit,
            title: 'Teacher creates learning material',
            desc: 'Guru memasukkan materi ajar, seperti teks ringkas, konsep gambar, atau pertanyaan kosakata yang sesuai topik kurikulum.',
        },
        {
            number: '02',
            role: 'Guru',
            roleColor: 'bg-blue-50 text-blue-700 border-blue-200',
            icon: LayoutGrid,
            title: 'Teacher selects a game template',
            desc: 'Guru memilih pola permainan yang diinginkan (pilihan ganda adaptif, pencocokan angka/gambar, atau kelompok objek).',
        },
        {
            number: '03',
            role: 'Sistem MINDCLASS',
            roleColor: 'bg-slate-100 text-slate-800 border-slate-200',
            icon: Cpu,
            title: 'MINDCLASS generates adaptive variations',
            desc: 'Mesin adaptif secara cerdas menyusun variasi ukuran tombol, kontras warna, orientasi tata letak, dan mode audio dari materi yang sama.',
        },
        {
            number: '04',
            role: 'Guru',
            roleColor: 'bg-blue-50 text-blue-700 border-blue-200',
            icon: Send,
            title: 'Teacher assigns the game to students',
            desc: 'Guru mengaitkan materi game yang sudah terpersonalisasi ke profil masing-masing siswa dengan pengaturan metode akses yang sesuai.',
        },
        {
            number: '05',
            role: 'Siswa CP',
            roleColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            icon: PlayCircle,
            title: 'Students interact with the learning game',
            desc: 'Siswa memainkan game interaktif di MINDCLASS Adventure World menggunakan metode akses pilihan mereka dengan tempo yang nyaman.',
        },
        {
            number: '06',
            role: 'Guru',
            roleColor: 'bg-blue-50 text-blue-700 border-blue-200',
            icon: ClipboardCheck,
            title: 'Teacher reviews learning & interaction results',
            desc: 'Guru melihat ringkasan akurasi, waktu respon belajar, dan kenyamanan metode akses untuk mengoptimalkan sesi pembelajaran berikutnya.',
        },
    ];

    return (
        <section id="how-it-works" className="py-20 lg:py-28 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
                        Alur Penggunaan
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Bagaimana MINDCLASS Bekerja?
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        Enam langkah sederhana dan terintegrasi dari persiapan materi oleh guru hingga evaluasi hasil interaksi siswa.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {steps.map((step, idx) => {
                        const Icon = step.icon;
                        return (
                            <div
                                key={idx}
                                className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-7 relative hover:shadow-md hover:border-blue-300 transition-all duration-200 flex flex-col justify-between"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-3xl font-extrabold text-blue-300">
                                            {step.number}
                                        </span>
                                        <span
                                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${step.roleColor}`}
                                        >
                                            Peran: {step.role}
                                        </span>
                                    </div>

                                    <div className="w-11 h-11 rounded-xl bg-white text-blue-600 shadow-xs border border-slate-200 flex items-center justify-center">
                                        <Icon className="w-5 h-5" />
                                    </div>

                                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                                        {step.title}
                                    </h3>

                                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                        {step.desc}
                                    </p>
                                </div>

                                <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between text-xs text-blue-600 font-semibold">
                                    <span>Langkah {idx + 1} dari 6</span>
                                    {idx < 5 && <ArrowRight className="w-4 h-4 text-slate-400" />}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Callout */}
                <div className="mt-12 p-6 bg-blue-50/70 border border-blue-200 rounded-2xl text-center max-w-3xl mx-auto">
                    <p className="text-xs sm:text-sm font-semibold text-blue-900">
                        "Dengan otomatisasi adaptif, guru menghemat waktu persiapan hingga 75% sambil memastikan setiap anak mendapatkan perlakuan akses yang tepat."
                    </p>
                </div>
            </div>
        </section>
    );
}
