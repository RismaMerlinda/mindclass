import React from 'react';
import { Gamepad2, Layers, BarChart3, LineChart, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function Features() {
    const featuresList = [
        {
            icon: Gamepad2,
            iconBg: 'bg-blue-50 text-blue-600',
            borderColor: 'hover:border-blue-300',
            title: '1. Adaptive Game Generation',
            subtitle: 'Otomasi Ragam Permainan Edukatif',
            description:
                'Membantu guru menghasilkan beberapa variasi permainan edukatif dari satu materi pembelajaran. Guru cukup menentukan konsep materi, dan MINDCLASS secara otomatis menyesuaikan mekanisme, tantangan, dan tampilan game.',
            bullets: [
                'Variasi visual & mekanisme dari satu bank materi ajar',
                'Penyesuaian kecepatan tempo dan durasi permainan',
                'Tingkat kesulitan adaptif yang ramah kognisi anak',
            ],
        },
        {
            icon: Layers,
            iconBg: 'bg-blue-50 text-blue-600',
            borderColor: 'hover:border-blue-300',
            title: '2. Multiple Access Methods',
            subtitle: '5 Pilihan Interaksi Multi-Modal',
            description:
                'Menyediakan pilihan metode akses interaktif yang dapat dipilih sesuai kemampuan gerak anak: Standard Touch, Large Button Touch, One-Hand Interaction, Hand Gesture Recognition, dan Audio Instruction.',
            bullets: [
                'Target sentuhan yang diperbesar hingga 88px (Large Button)',
                'Dukungan navigasi satu tangan (One-Hand Mode)',
                'Instruksi berbasis audio & deteksi gestur tangan',
            ],
        },
        {
            icon: BarChart3,
            iconBg: 'bg-blue-50 text-blue-600',
            borderColor: 'hover:border-blue-300',
            title: '3. Learning Access Verification',
            subtitle: 'Komparasi Interaksi Berbasis Data',
            description:
                'Membantu guru membandingkan hasil interaksi anak menggunakan metode akses yang berbeda berdasarkan data aktivitas pembelajaran riil, seperti waktu respon, tingkat penyelesaian, dan frekuensi salah tekan.',
            bullets: [
                'Perbandingan objektif antara metode sentuh vs suara',
                'Metrik kenyamanan & waktu ketuntasan tugas',
                'Dasar evaluasi pedagogik guru untuk penyesuaian kelas',
            ],
        },
        {
            icon: LineChart,
            iconBg: 'bg-blue-50 text-blue-600',
            borderColor: 'hover:border-blue-300',
            title: '4. Student Learning Monitoring',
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
        <section id="features" className="py-20 lg:py-28 bg-[#F8FAFC] relative border-y border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
                        Fitur Utama
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Fitur Inovatif yang Berfokus pada Aksesibilitas Pembelajaran
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        Dirancang khusus untuk memenuhi kebutuhan pengajaran di Sekolah Luar Biasa (SLB) dan sekolah inklusif
                        dengan teknologi yang mudah digunakan guru.
                    </p>
                </div>

                {/* 4 Feature Cards Grid */}
                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                    {featuresList.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={index}
                                className={`bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 ${item.borderColor} shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group`}
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div
                                            className={`w-12 h-12 rounded-xl ${item.iconBg} border border-blue-200/70 flex items-center justify-center transition-transform group-hover:scale-105`}
                                        >
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <span className="text-xs font-bold text-slate-400 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md">
                                            Modul 0{index + 1}
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs font-semibold text-blue-600 mt-0.5">
                                            {item.subtitle}
                                        </p>
                                    </div>

                                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                        {item.description}
                                    </p>

                                    <div className="pt-3 space-y-2 border-t border-slate-100">
                                        {item.bullets.map((bullet, bIdx) => (
                                            <div key={bIdx} className="flex items-center gap-2 text-xs text-slate-700">
                                                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                                                <span>{bullet}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Important Non-Medical Disclaimer Banner */}
                <div className="mt-12 bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200/60">
                        <ShieldAlert className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5 text-left">
                        <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                            Pemberitahuan Batasan Pedagogik (Non-Medis)
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                            MINDCLASS adalah platform asistif edukasi untuk mendukung akses belajar siswa dan <strong>bukan merupakan alat diagnosis medis</strong>. Data interaksi pembelajaran berfungsi sebagai referensi observasi pengajaran bagi guru dan orang tua, bukan untuk menegakkan diagnosis klinis kondisi Cerebral Palsy.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
