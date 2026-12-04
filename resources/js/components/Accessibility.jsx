import React, { useState } from 'react';
import { MousePointer, Maximize2, Hand, Sparkles, Volume2, Info, Check, Play } from 'lucide-react';
import Reveal from './common/Reveal';
import FloatingEduShapes from './common/FloatingEduShapes';
import { playClickTone, speakIndonesian } from '../utils/sound';

export default function Accessibility() {
    const [selectedMethod, setSelectedMethod] = useState(0);
    const [thumbSide, setThumbSide] = useState('right');
    const [audioSpeaking, setAudioSpeaking] = useState(false);

    const methods = [
        {
            id: 'standard',
            title: '1. Sentuh Standar',
            shortDesc: 'Interaksi sentuh layar konvensional untuk siswa dengan kontrol motorik halus yang memadai.',
            icon: MousePointer,
            iconColor: 'text-blue-600 bg-blue-50 border-blue-200',
            suitableFor: 'Siswa dengan Cerebral Palsy tipe ringan yang mampu melakukan sentuhan presisi pada layar tablet atau laptop.',
            features: [
                'Resolusi sentuh standar untuk efisiensi ruang layar',
                'Pilihan ganda dan seret-lepas (drag & drop) klasik',
                'Cocok untuk materi dengan banyak opsi jawaban sekaligus',
            ],
            badge: 'Tingkat Presisi Tinggi',
        },
        {
            id: 'large-button',
            title: '2. Sentuh Tombol Besar',
            shortDesc: 'Tombol berukuran ekstra besar dengan jarak spasi longgar untuk mencegah kesalahan tekan akibat tremor.',
            icon: Maximize2,
            iconColor: 'text-sky-600 bg-sky-50 border-sky-200',
            suitableFor: 'Siswa dengan Cerebral Palsy spastik atau ataksia yang mengalami kesulitan dalam menyentuh target kecil.',
            features: [
                'Ukuran target sentuhan hingga 88px (memenuhi batas aksesibilitas >= 80px)',
                'Zona aman (spasi) anti salah-klik di sekitar tombol dengan peredam tremor 600ms',
                'Kontras warna tinggi untuk memperjelas batas tombol',
            ],
            badge: 'Sangat Direkomendasikan',
        },
        {
            id: 'one-hand',
            title: '3. Interaksi Satu Tangan',
            shortDesc: 'Tata letak antarmuka yang terpusat di satu sisi layar (kanan atau kiri) untuk siswa dengan hemiplegia.',
            icon: Hand,
            iconColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
            suitableFor: 'Siswa dengan Cerebral Palsy Hemiplegia yang dominan hanya dapat menggunakan salah satu sisi lengan/tangan.',
            features: [
                'Pengaturan mode Kidal (Kiri) atau Dominan Kanan dalam 1 klik',
                'Semua tombol interaktif berada dalam radius jangkauan satu jempol di bagian bawah layar',
                'Mengeliminasi kebutuhan mengangkat lengan ke area layar yang jauh',
            ],
            badge: 'Ramah Hemiplegia',
        },
        {
            id: 'gesture',
            title: '4. Pengenalan Gestur Tangan',
            shortDesc: 'Deteksi gerakan tangan atau lambaian sederhana melalui kamera tanpa perlu menyentuh layar secara fisik.',
            icon: Sparkles,
            iconColor: 'text-violet-600 bg-violet-50 border-violet-200',
            suitableFor: 'Siswa yang memiliki kelelahan otot saat memegang stylus/layar atau yang lebih nyaman bergerak bebas di udara.',
            features: [
                'Deteksi gestur tangan terbuka, kepalan, atau lambaian arah berbasis kamera',
                'Dapat dikalibrasi sesuai rentang gerak unik setiap anak dengan pengatur waktu diam',
                'Bebas sentuhan fisik tanpa lelah sentuh',
            ],
            badge: 'Teknologi Visi Asistif',
        },
        {
            id: 'audio',
            title: '5. Instruksi Audio',
            shortDesc: 'Panduan suara interaktif dan respons suara berkode nada bagi siswa dengan hambatan visual-motorik.',
            icon: Volume2,
            iconColor: 'text-amber-600 bg-amber-50 border-amber-200',
            suitableFor: 'Siswa yang merespons instruksi verbal lebih baik atau membutuhkan konfirmasi audio berulang.',
            features: [
                'Pembacaan narasi soal secara otomatis dengan suara ramah anak',
                'Efek suara umpan balik positif untuk setiap interaksi',
                'Dapat dihubungkan dengan tombol sakelar eksternal',
            ],
            badge: 'Akses Multi-Sensori',
        },
    ];

    const current = methods[selectedMethod];
    const CurrentIcon = current.icon;

    const handleTestAudio = () => {
        setAudioSpeaking(true);
        speakIndonesian(
            'Halo! Ini adalah contoh panduan suara interaktif MINDCLASS yang ramah anak.',
            true,
            () => setAudioSpeaking(false)
        );
    };

    return (
        <section id="accessibility" className="py-20 lg:py-24 bg-white border-t border-slate-200/70 relative overflow-hidden">
            <FloatingEduShapes variant="accessibility" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <Reveal className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
                        Komitmen Aksesibilitas
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Pilih Cara Interaksi yang{' '}
                        <span className="text-blue-600">Paling Nyaman untuk Anak!</span>
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        Lima metode akses fleksibel yang memberi kendali penuh kepada guru dan anak sesuai kondisi motorik masing-masing.
                    </p>
                </Reveal>

                {/* Important Pedagogic Notice: Methods are Optional */}
                <Reveal delay={60}>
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
                </Reveal>

                {/* Interactive Method Explorer */}
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: List of 5 methods as interactive tabs */}
                    <Reveal direction="left" className="lg:col-span-5 space-y-2.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 px-1">
                            Pilih Metode Untuk Melihat Detail:
                        </div>
                        <div role="tablist" aria-label="Daftar metode aksesibilitas" className="space-y-2.5">
                            {methods.map((method, idx) => {
                                const Icon = method.icon;
                                const isSelected = selectedMethod === idx;
                                return (
                                    <button
                                        key={method.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={isSelected}
                                        onClick={() => {
                                            setSelectedMethod(idx);
                                            playClickTone(true);
                                        }}
                                        className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center gap-3.5 cursor-pointer mc-btn-interactive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                                            isSelected
                                                ? 'bg-blue-50/90 border-blue-500 shadow-sm ring-1 ring-blue-500'
                                                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                                        }`}
                                    >
                                        <div
                                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-200 ${
                                                isSelected ? 'scale-105' : ''
                                            } ${method.iconColor}`}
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
                    </Reveal>

                    {/* Right Column: Detailed Card + Interactive Visual Preview */}
                    <Reveal direction="right" delay={80} className="lg:col-span-7">
                        <div
                            key={current.id}
                            className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-sm space-y-6 mc-pop-in"
                        >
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
                                    Inti Aksesibilitas MINDCLASS
                                </span>
                            </div>

                            {/* Short Description */}
                            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                                {current.shortDesc}
                            </p>

                            {/* Interactive Visual Preview per Accessibility Mode */}
                            <div className="p-4 rounded-2xl bg-gradient-to-br from-sky-50/80 to-blue-50/50 border border-blue-100 space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700">
                                        Visualisasi Antarmuka Mode Ini
                                    </span>
                                    {current.id === 'one-hand' && (
                                        <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-blue-200">
                                            <button
                                                type="button"
                                                onClick={() => setThumbSide('left')}
                                                className={`text-[10px] font-bold px-2 py-0.5 rounded-md cursor-pointer ${
                                                    thumbSide === 'left' ? 'bg-blue-600 text-white' : 'text-slate-600'
                                                }`}
                                            >
                                                Kiri
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setThumbSide('right')}
                                                className={`text-[10px] font-bold px-2 py-0.5 rounded-md cursor-pointer ${
                                                    thumbSide === 'right' ? 'bg-blue-600 text-white' : 'text-slate-600'
                                                }`}
                                            >
                                                Kanan
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {current.id === 'standard' && (
                                    <div className="grid grid-cols-4 gap-2">
                                        {['A', 'B', 'C', 'D'].map((opt) => (
                                            <div
                                                key={opt}
                                                className="py-2 rounded-lg bg-white border border-slate-200 text-center text-xs font-bold text-slate-700 shadow-2xs"
                                            >
                                                Opsi {opt}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {current.id === 'large-button' && (
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="min-h-[64px] rounded-2xl bg-white border-2 border-blue-300 flex items-center justify-center text-sm font-extrabold text-blue-700 shadow-xs">
                                            Target Luas ≥ 84px
                                        </div>
                                        <div className="min-h-[64px] rounded-2xl bg-blue-600 text-white flex items-center justify-center text-sm font-extrabold shadow-xs">
                                            Zona Aman Anti-Tremor
                                        </div>
                                    </div>
                                )}

                                {current.id === 'one-hand' && (
                                    <div className={`flex ${thumbSide === 'left' ? 'justify-start' : 'justify-end'}`}>
                                        <div className="w-52 bg-white border border-emerald-200 rounded-2xl p-2.5 space-y-1.5 shadow-xs">
                                            <div className="text-[10px] font-bold text-emerald-700">
                                                Zona Jempol ({thumbSide === 'left' ? 'Kidal' : 'Kanan'})
                                            </div>
                                            <div className="grid grid-cols-2 gap-1.5">
                                                <span className="py-1.5 bg-emerald-50 text-emerald-800 rounded-lg text-center text-xs font-bold">1</span>
                                                <span className="py-1.5 bg-emerald-600 text-white rounded-lg text-center text-xs font-bold">2 ✓</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {current.id === 'gesture' && (
                                    <div className="flex items-center justify-between bg-white rounded-xl p-3 border border-violet-200">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center mc-float">
                                                <Hand className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-slate-800">Sensor Lambaian Aktif</div>
                                                <div className="text-[11px] text-slate-500">Tanpa menyentuh layar • Waktu diam 1,2 dtk</div>
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-bold text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-1 rounded-full">
                                            Tanpa Sentuhan
                                        </span>
                                    </div>
                                )}

                                {current.id === 'audio' && (
                                    <div className="flex items-center justify-between bg-white rounded-xl p-3 border border-amber-200 gap-3">
                                        <button
                                            type="button"
                                            onClick={handleTestAudio}
                                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-colors cursor-pointer"
                                        >
                                            <Play className="w-3.5 h-3.5 fill-current" />
                                            <span>{audioSpeaking ? 'Memutar Suara...' : 'Dengar Contoh Suara'}</span>
                                        </button>
                                        <div className="flex items-end gap-1 h-5" aria-hidden="true">
                                            {[3, 5, 4, 6, 3, 5].map((h, i) => (
                                                <span
                                                    key={i}
                                                    className={`w-1 rounded-full bg-amber-500 ${audioSpeaking ? 'mc-sound-bar' : 'opacity-40'}`}
                                                    style={{ height: `${h * 3}px`, animationDelay: `${i * 90}ms` }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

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
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
