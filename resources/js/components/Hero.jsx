import React from 'react';
import { ArrowRight, ArrowDown, Gamepad2 } from 'lucide-react';
import { useReducedMotion } from '../utils/motion';
import FloatingEduShapes from './common/FloatingEduShapes';

export default function Hero({ onNavigate }) {
    const reducedMotion = useReducedMotion();

    const scrollTo = (e, id) => {
        e.preventDefault();
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
    };

    const goToDemo = (e) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate('/demo');
        } else {
            window.location.href = '/demo';
        }
    };

    return (
        <section
            id="home"
            className="relative pt-20 pb-24 sm:pt-22 sm:pb-26 lg:h-[100dvh] lg:min-h-[550px] lg:max-h-[760px] lg:pt-20 lg:pb-24 flex flex-col justify-center overflow-hidden bg-gradient-to-b from-[#EFF6FF] via-[#F5FAFF] to-[#FEF9F2]"
        >
            {/* Subtle Floating Pastel Sky & Geometric Accents */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <div className="max-w-7xl mx-auto relative h-full">
                    <div className="absolute -top-24 left-1/5 w-[420px] h-[420px] bg-sky-200/40 rounded-full blur-3xl" />
                    <div className="absolute top-12 right-1/12 w-[380px] h-[380px] bg-blue-100/45 rounded-full blur-3xl" />

                    {/* Playful Geometric Accents (+, triangles, dots, clouds) */}
                    <svg viewBox="0 0 120 60" className="hidden md:block absolute top-20 left-6 w-20 text-white/95 drop-shadow-xs mc-float-slow">
                        <path
                            d="M25 48 H92 C102 48 108 41 108 33 C108 25 101 19 92 20 C88 10 77 4 65 6 C54 7 45 14 43 23 C33 21 20 27 18 37 C17 43 20 48 25 48 Z"
                            fill="currentColor"
                        />
                    </svg>
                    <svg viewBox="0 0 36 36" className="hidden sm:block absolute top-24 left-[47%] w-5 h-5 text-amber-300 mc-twinkle">
                        <path d="M18 2 L22 14 L34 18 L22 22 L18 34 L14 22 L2 18 L14 14 Z" fill="currentColor" />
                    </svg>
                    <svg viewBox="0 0 24 24" className="hidden lg:block absolute top-36 left-[51%] w-4 h-4 text-blue-400/70">
                        <path d="M12 4 V20 M4 12 H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <svg viewBox="0 0 28 28" className="hidden lg:block absolute top-22 right-[12%] w-5 h-5 text-amber-400/75">
                        <polygon points="14,3 25,23 3,23" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>
            <FloatingEduShapes variant="hero" />

            {/* Main Hero Content Centered Vertically Above the Blue Hill */}
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
                <div className="grid lg:grid-cols-12 gap-4 lg:gap-6 items-center">
                    {/* Left Column: Crisp Headline, Description & Pill CTAs */}
                    <div className="lg:col-span-6 text-center lg:text-left space-y-3.5 xl:space-y-4">
                        {/* Tagline Pill */}
                        <div
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-blue-200/80 shadow-xs mc-fade-up"
                            style={{ animationDelay: '40ms' }}
                        >
                            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                            <span className="text-[10px] sm:text-[11px] font-bold text-blue-900 tracking-wide uppercase">
                                Teknologi Edukasi Adaptif &bull; Platform Pembelajaran Inklusif
                            </span>
                        </div>

                        {/* Main Headline */}
                        <h1
                            className="text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-[3.15rem] font-extrabold text-slate-900 tracking-tight leading-[1.1] mc-fade-up"
                            style={{ animationDelay: '100ms' }}
                        >
                            Belajar Tanpa Batas,{' '}
                            <span className="text-blue-600 block sm:inline">
                                Tumbuh Dengan Percaya Diri.
                            </span>
                        </h1>

                        {/* Subheadline */}
                        <p
                            className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal mc-fade-up"
                            style={{ animationDelay: '160ms' }}
                        >
                            MINDCLASS membantu guru menciptakan pengalaman belajar yang adaptif dan inklusif
                            melalui permainan edukatif multi-akses yang dapat disesuaikan dengan kebutuhan fisik setiap anak.
                        </p>

                        {/* Playful Tactile Pill CTA Buttons */}
                        <div
                            className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mc-fade-up"
                            style={{ animationDelay: '220ms' }}
                        >
                            <a
                                href="#contact"
                                onClick={(e) => scrollTo(e, '#contact')}
                                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 border-2 border-white/90 rounded-full shadow-[0_4px_0_0_#1d4ed8] hover:shadow-[0_6px_0_0_#1e40af] mc-btn-interactive focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
                            >
                                <span>Mulai Eksplorasi</span>
                                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                            </a>
                            <a
                                href="/demo"
                                onClick={goToDemo}
                                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-blue-700 bg-white hover:bg-sky-50 border-2 border-blue-200 hover:border-blue-400 rounded-full shadow-[0_4px_0_0_#dbeafe] hover:shadow-[0_6px_0_0_#bfdbfe] mc-btn-interactive focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
                            >
                                <Gamepad2 className="w-4 h-4 text-blue-600 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
                                <span>Coba Simulasi Langsung</span>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Large Seamless Transparent Robot & Kids Illustration */}
                    <div className="lg:col-span-6 mc-fade-up flex justify-center lg:justify-end" style={{ animationDelay: '160ms' }}>
                        <div className="relative w-full max-w-[540px] xl:max-w-[600px] flex items-center justify-center lg:translate-y-3">
                            <img
                                src="/images/hero-inclusive-kids.png"
                                alt="Anak-anak belajar ceria bersama maskot robot pintar MINDCLASS menggunakan permainan edukatif inklusif"
                                width="1024"
                                height="768"
                                className="w-full max-h-[340px] sm:max-h-[370px] xl:max-h-[430px] h-auto object-contain drop-shadow-[0_14px_24px_rgba(37,99,235,0.12)] mc-float-slow select-none"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* GenKiddo-Inspired Vibrant Wavy Landscape Hill (Always Visible Above the Fold) */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-10" aria-hidden="true">
                <svg viewBox="0 0 1440 120" className="w-full h-20 sm:h-24 lg:h-26 block" preserveAspectRatio="none">
                    {/* Back Soft Pastel Sky Hill */}
                    <path
                        d="M0,30 C260,0 520,58 800,26 C1080,-4 1280,44 1440,14 L1440,120 L0,120 Z"
                        fill="#93C5FD"
                        opacity="0.55"
                    />
                    {/* Front Vibrant MINDCLASS Blue Hill */}
                    <path
                        d="M0,48 C290,78 540,18 840,46 C1100,68 1290,30 1440,40 L1440,120 L0,120 Z"
                        fill="#3B82F6"
                    />
                    {/* Subtle highlight crest */}
                    <path
                        d="M0,48 C290,78 540,18 840,46 C1100,68 1290,30 1440,40"
                        fill="none"
                        stroke="#60A5FA"
                        strokeWidth="4"
                    />
                </svg>
            </div>

            {/* Centered Scroll Cue Comfortably Inside the Blue Hill */}
            <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-30">
                <a
                    href="#about"
                    onClick={(e) => scrollTo(e, '#about')}
                    className="group inline-flex flex-col items-center gap-1 text-white hover:text-blue-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl px-3 py-0.5"
                >
                    <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest drop-shadow-xs">
                        Pelajari Selengkapnya
                    </span>
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-white/85 flex items-center justify-center group-hover:translate-y-0.5 transition-transform">
                        <ArrowDown className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                </a>
            </div>
        </section>
    );
}
