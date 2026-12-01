import React from 'react';
import { Heart, Users, Clock, Lightbulb, Compass, Award } from 'lucide-react';

export default function About() {
    return (
        <section id="about" className="py-20 lg:py-28 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
                        Tentang MINDCLASS
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Mendukung Guru Menghadirkan Pembelajaran Setara bagi Anak dengan Cerebral Palsy
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        Cerebral Palsy (CP) adalah kondisi motorik yang memengaruhi koordinasi gerak dan tonus otot.
                        Setiap anak memiliki keunikan fisik tersendiri, namun potensi belajar mereka tidak terbatas.
                    </p>
                </div>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    {/* Visual Card / Pillars */}
                    <div className="lg:col-span-5 space-y-4">
                        <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-sm relative overflow-hidden">
                            <div className="relative z-10 space-y-4">
                                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center">
                                    <Heart className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold tracking-tight">Pendidikan yang Memahami Kebutuhan Akses</h3>
                                <p className="text-blue-100 text-sm leading-relaxed">
                                    "Bukan materi pelajaran yang harus diturunkan standarnya, melainkan pintu masuk dan interaksi belajarnya yang perlu dibuka seluas-luasnya."
                                </p>
                                <div className="pt-4 border-t border-white/20 flex items-center justify-between text-xs text-blue-100">
                                    <span>MINDCLASS Educational Platform</span>
                                    <span className="font-semibold text-white">Inklusif &bull; Adaptif &bull; Setara</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Comparison Fact Box */}
                        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
                            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                                <Clock className="w-4 h-4 text-blue-600" />
                                <span>Tantangan Nyata Guru Sekolah Luar Biasa (SLB)</span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                Membuat media interaktif satu per satu untuk 5 siswa dengan karakteristik motorik berbeda membutuhkan waktu 6–8 jam setiap minggunya. MINDCLASS memangkas proses ini menjadi hitungan detik melalui otomatisasi adaptif.
                            </p>
                        </div>
                    </div>

                    {/* Explanatory Text & Value Points */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="space-y-4 text-slate-600 leading-relaxed">
                            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                                Setiap Anak Unik, Cara Berinteraksinya Pun Beragam
                            </h3>
                            <p>
                                Sebagian siswa dengan Cerebral Palsy mungkin memiliki kontrol motorik halus yang terbatas untuk mengetuk tombol kecil di layar sentuh standar, sementara sebagian lain membutuhkan target sentuhan yang lebih besar, gestur tangan sederhana, atau instruksi audio bertingkat.
                            </p>
                            <p>
                                <strong className="text-slate-900">MINDCLASS hadir sebagai jembatan teknologi.</strong> Guru cukup memasukkan satu konsep materi ajar, dan sistem kami secara otomatis menggenerasi beragam variasi permainan edukatif dengan layout, ukuran elemen, serta metode interaksi yang dapat dikonfigurasi per siswa.
                            </p>
                        </div>

                        {/* 4 Core Pillars */}
                        <div className="grid sm:grid-cols-2 gap-4 pt-2">
                            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                                        <Lightbulb className="w-4 h-4" />
                                    </div>
                                    <h4 className="font-bold text-slate-900 text-sm">Efisiensi Guru</h4>
                                </div>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Generasi otomatis variasi media pembelajaran tanpa perlu mendesain dari nol secara manual.
                                </p>
                            </div>

                            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                                        <Compass className="w-4 h-4" />
                                    </div>
                                    <h4 className="font-bold text-slate-900 text-sm">Aksesibel &amp; Fleksibel</h4>
                                </div>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Mendukung berbagai metode input: layar sentuh standar, tombol besar, satu tangan, dan suara.
                                </p>
                            </div>

                            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                                        <Award className="w-4 h-4" />
                                    </div>
                                    <h4 className="font-bold text-slate-900 text-sm">Kemandirian Siswa</h4>
                                </div>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Membangun rasa percaya diri anak dalam menyelesaikan tugas dan permainan edukatif secara mandiri.
                                </p>
                            </div>

                            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                                        <Users className="w-4 h-4" />
                                    </div>
                                    <h4 className="font-bold text-slate-900 text-sm">Data Berbasis Bukti</h4>
                                </div>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Bantu guru melihat metode akses mana yang paling nyaman dan responsif bagi setiap murid secara objektif.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
