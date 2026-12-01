import React from 'react';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    const scrollTo = (e, id) => {
        e.preventDefault();
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <footer className="bg-slate-900 text-white pt-16 pb-12 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-800">
                    {/* Brand Description */}
                    <div className="lg:col-span-5 space-y-4">
                        <a
                            href="#home"
                            onClick={(e) => scrollTo(e, '#home')}
                            className="flex items-center gap-3 group"
                        >
                            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <span className="font-extrabold text-2xl tracking-tight text-white">
                                MIND<span className="text-blue-400">CLASS</span>
                            </span>
                        </a>

                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
                            Platform pembelajaran berbasis Adaptive Game Generation dan Learning Access Verification untuk mendukung pendidikan inklusif bagi anak dengan Cerebral Palsy.
                        </p>

                        <div className="flex items-center gap-2 pt-2">
                            {['Twitter', 'LinkedIn', 'Instagram', 'YouTube'].map((social) => (
                                <span
                                    key={social}
                                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-400 hover:text-white flex items-center justify-center text-xs font-semibold cursor-pointer transition-colors"
                                    title={`MINDCLASS on ${social}`}
                                >
                                    {social.charAt(0)}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="lg:col-span-3 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                            Navigasi Halaman
                        </h4>
                        <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                            <li>
                                <a href="#home" onClick={(e) => scrollTo(e, '#home')} className="hover:text-blue-400 transition-colors">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="#about" onClick={(e) => scrollTo(e, '#about')} className="hover:text-blue-400 transition-colors">
                                    About MINDCLASS
                                </a>
                            </li>
                            <li>
                                <a href="#features" onClick={(e) => scrollTo(e, '#features')} className="hover:text-blue-400 transition-colors">
                                    Fitur Utama
                                </a>
                            </li>
                            <li>
                                <a href="#how-it-works" onClick={(e) => scrollTo(e, '#how-it-works')} className="hover:text-blue-400 transition-colors">
                                    How It Works
                                </a>
                            </li>
                            <li>
                                <a href="#accessibility" onClick={(e) => scrollTo(e, '#accessibility')} className="hover:text-blue-400 transition-colors">
                                    Accessibility Methods
                                </a>
                            </li>
                            <li>
                                <a href="#pricing" onClick={(e) => scrollTo(e, '#pricing')} className="hover:text-blue-400 transition-colors">
                                    Pricing &amp; Paket
                                </a>
                            </li>
                            <li>
                                <a href="#contact" onClick={(e) => scrollTo(e, '#contact')} className="hover:text-blue-400 transition-colors">
                                    Kontak &amp; Permohonan Demo
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Support */}
                    <div className="lg:col-span-4 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                            Informasi Kontak
                        </h4>
                        <div className="space-y-3 text-xs sm:text-sm text-slate-400">
                            <div className="flex items-start gap-2.5">
                                <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                                <span>kontak@mindclass.id</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                                <span>+62 812-3456-7890</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                                <span>Kompleks Pendidikan Khusus &amp; Teknologi Asistif, Indonesia</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <p>&copy; {new Date().getFullYear()} MINDCLASS. Seluruh hak cipta dilindungi undang-undang.</p>
                    <div className="flex items-center gap-6">
                        <a href="#about" onClick={(e) => scrollTo(e, '#about')} className="hover:text-slate-300 transition-colors">
                            Kebijakan Privasi
                        </a>
                        <a href="#about" onClick={(e) => scrollTo(e, '#about')} className="hover:text-slate-300 transition-colors">
                            Ketentuan Layanan
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
