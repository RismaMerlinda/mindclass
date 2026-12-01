import React, { useState } from 'react';
import { MousePointer, Maximize2, Hand, Sparkles, Volume2, Info, Check } from 'lucide-react';

export default function Accessibility() {
    const [selectedMethod, setSelectedMethod] = useState(0);

    const methods = [
        {
            id: 'standard',
            title: '1. Standard Touch',
            shortDesc: 'Interaksi sentuh layar konvensional untuk siswa dengan kontrol motorik halus yang memadai.',
            icon: MousePointer,
            iconColor: 'text-blue-600 bg-blue-50 border-blue-200',
            suitableFor: 'Siswa dengan Cerebral Palsy tipe ringan yang mampu melakukan sentuhan presisi pada layar tablet atau laptop.',
            features: [
                'Resolusi sentuh standar untuk efisiensi ruang layar',
                'Multi-choice dan drag-and-drop klasik',
                'Cocok untuk materi dengan banyak opsi jawaban sekaligus',
            ],
            badge: 'Tingkat Presisi Tinggi',
        },
        {
            id: 'large-button',
            title: '2. Large Button Touch',
            shortDesc: 'Tombol berukuran ekstra besar dengan jarak spasi longgar untuk mencegah kesalahan tekan akibat tremor.',
            icon: Maximize2,
            iconColor: 'text-blue-600 bg-blue-50 border-blue-200',
            suitableFor: 'Siswa dengan Cerebral Palsy spastik atau ataksia yang mengalami kesulitan dalam menyentuh target kecil.',
            features: [
                'Ukuran target sentuhan hingga 88px (memenuhi batas aksesibilitas >= 80px)',
                'Zona aman (padding) anti salah-klik di sekitar tombol dengan debounce tremor 600ms',
                'Kontras warna tinggi untuk memperjelas batas tombol',
            ],
            badge: 'Sangat Direkomendasikan',
        },
        {
            id: 'one-hand',
            title: '3. One-Hand Interaction',
            shortDesc: 'Tata letak antarmuka yang terpusat di satu sisi layar (kanan atau kiri) untuk siswa dengan hemiplegia.',
            icon: Hand,
            iconColor: 'text-blue-600 bg-blue-50 border-blue-200',
            suitableFor: 'Siswa dengan Cerebral Palsy Hemiplegia yang dominan hanya dapat menggunakan salah satu sisi lengan/tangan.',
            features: [
                'Pengaturan mode Kidal (Kiri) atau Dominan Kanan dalam 1 klik',
                'Semua tombol interaktif berada dalam radius jangkauan satu jempol (Bottom Thumb Arc)',
                'Mengeliminasi kebutuhan mengangkat lengan ke area layar yang jauh',
            ],
            badge: 'Ramah Hemiplegia',
        },
        {
            id: 'gesture',
            title: '4. Hand Gesture Recognition',
            shortDesc: 'Deteksi gerakan tangan atau lambaian sederhana melalui webcam tanpa perlu menyentuh layar secara fisik.',
            icon: Sparkles,
            iconColor: 'text-blue-600 bg-blue-50 border-blue-200',
            suitableFor: 'Siswa yang memiliki kelelahan otot saat memegang stylus/layar atau yang lebih nyaman bergerak bebas di udara.',
            features: [
                'Deteksi gestur tangan terbuka, kepalan, atau lambaian arah berbasis MediaPipe vision',
                'Dapat dikalibrasi sesuai rentang gerak unik setiap anak dengan hover dwell timer',
                'Bebas sentuhan fisik (Zero Touch Fatigue)',
            ],
            badge: 'Teknologi Vision Asistif',
        },
        {
            id: 'audio',
            title: '5. Audio Instruction',
            shortDesc: 'Panduan suara interaktif dan respons suara berkode nada bagi siswa dengan hambatan visual-motorik.',
            icon: Volume2,
            iconColor: 'text-blue-600 bg-blue-50 border-blue-200',
            suitableFor: 'Siswa yang merespons instruksi verbal lebih baik atau membutuhkan konfirmasi audio berulang.',
            features: [
                'Pembacaan narasi soal secara otomatis dengan suara ramah anak (Web Speech API)',
                'Efek suara umpan balik positif untuk setiap interaksi',
                'Dapat dihubungkan dengan switch button eksternal',
            ],
            badge: 'Akses Multi-Sensori',
        },
    ];

    const current = methods[selectedMethod];
    const CurrentIcon = current.icon;

    return (
        <section id="accessibility" className="py-20 lg:py-28 bg-[#F8FAFC] relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
                        Komitmen Aksesibilitas
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        5 Metode Akses yang Dapat Disesuaikan Secara Fleksibel
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        Kami percaya bahwa aksesibilitas sejati tidak memaksakan satu metode untuk semua orang, melainkan memberikan kendali penuh kepada guru dan anak.
                    </p>
                </div>

                {/* Important Pedagogic Notice: Methods are Optional */}
                <div className="mb-10 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex items-start gap-4 max-w-4xl mx-auto">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 border border-blue-200/80">
                        <Info className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 text-left">
                        <h4 className="text-sm font-bold text-slate-900">
                            Prinsip Fleksibilitas Akses: Metode Bersifat Opsional
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            Setiap siswa memiliki profil motorik dan preferensi interaksi yang unik. Oleh karena itu, <strong>kelima metode akses ini bersifat opsional</strong> dan tidak semua metode harus digunakan oleh setiap siswa. Guru dapat memilih satu metode yang paling nyaman, atau menggabungkan metode sentuh dengan panduan audio sesuai hasil pengamatan kelas.
                        </p>
                    </div>
                </div>

                {/* Interactive Method Explorer */}
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: List of 5 methods as interactive tabs */}
                    <div className="lg:col-span-5 space-y-2.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 px-1">
                            Pilih Metode Untuk Melihat Detail:
                        </div>
                        {methods.map((method, idx) => {
                            const Icon = method.icon;
                            const isSelected = selectedMethod === idx;
                            return (
                                <button
                                    key={method.id}
                                    type="button"
                                    onClick={() => setSelectedMethod(idx)}
                                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-3.5 cursor-pointer ${
                                        isSelected
                                            ? 'bg-blue-50/80 border-blue-500 shadow-xs ring-1 ring-blue-500'
                                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                                    }`}
                                >
                                    <div
                                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${method.iconColor}`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <div className="text-sm font-bold text-slate-900 truncate">
                                                {method.title}
                                            </div>
                                            <span className="text-[10px] font-semibold text-slate-400">
                                                0{idx + 1}
                                            </span>
                                        </div>
                                        <div className="text-xs text-slate-500 truncate mt-0.5">
                                            {method.badge}
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Column: Detailed Card for Selected Method */}
                    <div className="lg:col-span-7">
                        <div className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 shadow-xs space-y-6">
                            <div className="flex items-center justify-between flex-wrap gap-3 pb-5 border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${current.iconColor}`}>
                                        <CurrentIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                                            {current.title}
                                        </h3>
                                        <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                                            {current.badge}
                                        </span>
                                    </div>
                                </div>
                                <span className="text-xs font-medium text-slate-400">
                                    MINDCLASS Accessibility Core
                                </span>
                            </div>

                            {/* Short Description */}
                            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                                {current.shortDesc}
                            </p>

                            {/* Suitable For */}
                            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                                <div className="text-xs font-bold uppercase tracking-wider text-slate-800">
                                    Karakteristik &amp; Rekomendasi Siswa:
                                </div>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                    {current.suitableFor}
                                </p>
                            </div>

                            {/* Key Highlights */}
                            <div className="space-y-3">
                                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Keunggulan Desain Antarmuka:
                                </div>
                                <div className="space-y-2">
                                    {current.features.map((feature, fIdx) => (
                                        <div key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                                            <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
