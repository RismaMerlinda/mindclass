import React, { useState, useEffect } from 'react';
import { Menu, X, LogIn, UserPlus, User, LogOut, LayoutDashboard } from 'lucide-react';

export default function Navbar({ onSelectPlan, onNavigate, currentUser, onLogout }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Beranda', href: '#home' },
        { name: 'Tentang', href: '#about' },
        { name: 'Fitur', href: '#features' },
        { name: 'Cara Kerja', href: '#how-it-works' },
        { name: 'Aksesibilitas', href: '#accessibility' },
        { name: 'Harga', href: '#pricing' },
        { name: 'Kontak', href: '#contact' },
    ];

    const scrollToSection = (e, href) => {
        e.preventDefault();
        setMobileMenuOpen(false);

        // If we're not on home page, navigate to '/' first
        if (window.location.pathname !== '/') {
            if (onNavigate) {
                onNavigate('/' + href);
                return;
            }
        }

        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const dashboardLink = currentUser?.role === 'student' ? '/student/learning' : '/teacher/dashboard';

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
                scrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 py-2'
                    : 'bg-transparent py-2.5'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <a
                        href="#home"
                        onClick={(e) => scrollToSection(e, '#home')}
                        className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-xl p-1"
                    >
                        <img
                            src="/images/mindclass-logo.png"
                            alt="Logo MINDCLASS"
                            className="h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                        />
                        <div className="hidden sm:flex flex-col">
                            <span className="font-extrabold text-lg sm:text-xl tracking-tight leading-none text-slate-900 group-hover:text-blue-600 transition-colors">
                                MIND<span className="text-blue-600">CLASS</span>
                            </span>
                            <span className="text-[11px] text-slate-500 font-medium mt-1">
                                Platform Pembelajaran Inklusif
                            </span>
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => scrollToSection(e, item.href)}
                                className="relative px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-blue-50/70 rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                                {item.name}
                            </a>
                        ))}
                    </nav>

                    {/* Auth Area */}
                    <div className="hidden lg:flex items-center gap-2.5">
                        {currentUser ? (
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => onNavigate(dashboardLink)}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-200/80 transition-all"
                                >
                                    <LayoutDashboard className="w-3.5 h-3.5" />
                                    <span>Dasbor</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => onNavigate('/profile')}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-blue-600 hover:bg-slate-100 rounded-xl transition-all"
                                >
                                    <User className="w-3.5 h-3.5 text-blue-600" />
                                    <span>{currentUser.name?.split(' ')[0] || 'Profil'}</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={onLogout}
                                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                                    title="Logout"
                                >
                                    <LogOut className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <>
                                <button
                                    type="button"
                                    onClick={() => onNavigate('/login')}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50/60 hover:border-blue-200 rounded-full border border-slate-200 mc-btn-interactive cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                                >
                                    <LogIn className="w-4 h-4 text-slate-500" />
                                    <span>Masuk</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => onNavigate('/register')}
                                    className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-full shadow-sm shadow-blue-600/30 mc-btn-interactive cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                                >
                                    <UserPlus className="w-4 h-4" />
                                    <span>Daftar Guru</span>
                                </button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            aria-label="Toggle Navigation Menu"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Dropdown Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden mt-3 pt-3 pb-4 border border-slate-200 bg-white rounded-2xl shadow-xl px-4 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="flex flex-col space-y-1">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    onClick={(e) => scrollToSection(e, item.href)}
                                    className="px-3 py-2 text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-2">
                            {currentUser ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => { setMobileMenuOpen(false); onNavigate(dashboardLink); }}
                                        className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-bold text-blue-700 bg-blue-50 rounded-xl border border-blue-200"
                                    >
                                        <LayoutDashboard className="w-4 h-4" />
                                        Buka Dasbor ({currentUser.role === 'student' ? 'Siswa' : 'Guru'})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setMobileMenuOpen(false); onNavigate('/profile'); }}
                                        className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 rounded-xl"
                                    >
                                        <User className="w-4 h-4" />
                                        Profil Pengguna
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setMobileMenuOpen(false); onLogout(); }}
                                        className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold text-red-600 bg-red-50 rounded-xl"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Keluar
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => { setMobileMenuOpen(false); onNavigate('/login'); }}
                                        className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                                    >
                                        <LogIn className="w-4 h-4" />
                                        Masuk
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setMobileMenuOpen(false); onNavigate('/register'); }}
                                        className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors"
                                    >
                                        <UserPlus className="w-4 h-4" />
                                        Daftar Guru
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
