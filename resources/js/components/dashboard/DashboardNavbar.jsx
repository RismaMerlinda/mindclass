import React, { useState } from 'react';
import { Menu, Bell, User, LogOut, ChevronDown, CheckCircle2, Sparkles, Building } from 'lucide-react';

export default function DashboardNavbar({
    activeView,
    teacher,
    onOpenMobile,
    onNavigate,
    onLogout,
    isSidebarCollapsed,
}) {
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    const viewTitles = {
        dashboard: 'Dashboard Overview',
        students: 'My Students',
        materials: 'Learning Materials',
        generator: 'Game Generator',
        activities: 'Learning Activities',
        verification: 'Access Verification',
    };

    const currentTitle = viewTitles[activeView] || 'Teacher Dashboard';

    return (
        <header
            className="sticky top-0 z-20 bg-white border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8"
        >
            <div className="flex items-center justify-between">
                {/* Left: Mobile hamburger & Page Title */}
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onOpenMobile}
                        className="lg:hidden p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer"
                    >
                        <Menu className="w-5 h-5" />
                    </button>

                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                                {currentTitle}
                            </h1>
                            <span className="hidden sm:inline-flex text-[10px] font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
                                Teacher Portal
                            </span>
                        </div>
                        <p className="text-[11px] text-slate-500 hidden sm:block">
                            {teacher?.school_name || 'Sekolah Inklusi'}
                        </p>
                    </div>
                </div>

                {/* Right: Notifications, Profile Chip & Quick Actions */}
                <div className="flex items-center gap-2.5">
                    {/* Notification Bell with Dropdown */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => {
                                setNotificationsOpen(!notificationsOpen);
                                setProfileDropdownOpen(false);
                            }}
                            className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded-xl relative transition-colors cursor-pointer"
                            title="Notifikasi Sistem"
                        >
                            <Bell className="w-4 h-4" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600" />
                        </button>

                        {notificationsOpen && (
                            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-lg border border-slate-200 p-4 z-50">
                                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                                    <span className="text-xs font-bold text-slate-900">Pemberitahuan Sistem</span>
                                    <span className="text-[10px] text-blue-600 font-semibold cursor-pointer">Tandai Dibaca</span>
                                </div>
                                <div className="py-3 space-y-2.5">
                                    <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-blue-50/70 border border-blue-100">
                                        <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                                        <div className="text-left">
                                            <p className="text-xs font-bold text-slate-900">MINDCLASS Siap Digunakan</p>
                                            <p className="text-[11px] text-slate-600 leading-snug">
                                                Platform siap mengelola data siswa, menyusun materi kurikulum, dan menghasilkan game adaptif.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Teacher Profile Avatar & Dropdown */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => {
                                setProfileDropdownOpen(!profileDropdownOpen);
                                setNotificationsOpen(false);
                            }}
                            className="flex items-center gap-2.5 py-1.5 px-2.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                            <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                                {teacher?.name ? teacher.name.charAt(0).toUpperCase() : 'G'}
                            </div>
                            <div className="text-left hidden md:block">
                                <p className="text-xs font-bold text-slate-900 leading-tight truncate max-w-[120px]">
                                    {teacher?.name || 'Guru Pengampu'}
                                </p>
                                <p className="text-[10px] text-slate-500">Pendidik</p>
                            </div>
                            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                        </button>

                        {profileDropdownOpen && (
                            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-lg border border-slate-200 py-1.5 z-50">
                                <div className="px-4 py-2.5 border-b border-slate-100">
                                    <p className="text-xs font-bold text-slate-900 truncate">{teacher?.name}</p>
                                    <p className="text-[11px] text-slate-500 truncate">{teacher?.email}</p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setProfileDropdownOpen(false);
                                        onNavigate('/profile');
                                    }}
                                    className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium cursor-pointer"
                                >
                                    <User className="w-3.5 h-3.5 text-slate-400" />
                                    <span>Profil Saya</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setProfileDropdownOpen(false);
                                        onLogout();
                                    }}
                                    className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium cursor-pointer"
                                >
                                    <LogOut className="w-3.5 h-3.5" />
                                    <span>Keluar (Logout)</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
