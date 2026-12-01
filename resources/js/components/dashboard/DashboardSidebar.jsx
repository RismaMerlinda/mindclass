import React from 'react';
import {
    LayoutDashboard,
    Users,
    BookOpen,
    Sparkles,
    Activity,
    ShieldCheck,
    User,
    LogOut,
    ChevronLeft,
    ChevronRight,
    X
} from 'lucide-react';

export default function DashboardSidebar({
    activeView,
    onSelectView,
    isCollapsed,
    onToggleCollapse,
    mobileOpen,
    onCloseMobile,
    onLogout,
    onNavigate,
}) {
    const navItems = [
        { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { key: 'students', label: 'My Students', icon: Users },
        { key: 'materials', label: 'Learning Materials', icon: BookOpen },
        { key: 'generator', label: 'Game Generator', icon: Sparkles },
        { key: 'activities', label: 'Learning Activities', icon: Activity },
        { key: 'verification', label: 'Access Verification', icon: ShieldCheck },
    ];

    const handleItemClick = (key) => {
        if (onCloseMobile) onCloseMobile();
        onSelectView(key);
    };

    const sidebarContent = (
        <div className="h-full flex flex-col justify-between py-5 px-3 bg-white">
            {/* Top Brand Header */}
            <div className="space-y-6">
                <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-2`}>
                    <button
                        type="button"
                        onClick={() => onNavigate('/')}
                        className="flex items-center gap-2.5 group focus:outline-none cursor-pointer"
                    >
                        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs group-hover:bg-blue-700 transition-colors shrink-0">
                            <Sparkles className="w-5 h-5" />
                        </div>
                        {!isCollapsed && (
                            <div className="text-left">
                                <span className="font-bold text-base text-slate-900 tracking-tight block">
                                    MIND<span className="text-blue-600">CLASS</span>
                                </span>
                                <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                                    Teacher Workspace
                                </span>
                            </div>
                        )}
                    </button>

                    {/* Mobile Close Button */}
                    <button
                        type="button"
                        onClick={onCloseMobile}
                        className="lg:hidden p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Main Navigation List */}
                <nav className="space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeView === item.key;
                        return (
                            <button
                                key={item.key}
                                type="button"
                                onClick={() => handleItemClick(item.key)}
                                title={isCollapsed ? item.label : undefined}
                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                    isActive
                                        ? 'bg-blue-50 text-blue-700 border border-blue-200/80 font-bold'
                                        : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                                } ${isCollapsed ? 'justify-center px-0' : ''}`}
                            >
                                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                                {!isCollapsed && <span className="truncate">{item.label}</span>}
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom Section: Profile, Logout & Collapse Toggle */}
            <div className="pt-4 border-t border-slate-200 space-y-1">
                {/* Profile */}
                <button
                    type="button"
                    onClick={() => {
                        if (onCloseMobile) onCloseMobile();
                        onNavigate('/profile');
                    }}
                    title={isCollapsed ? 'Profile' : undefined}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors cursor-pointer ${
                        isCollapsed ? 'justify-center px-0' : ''
                    }`}
                >
                    <User className="w-4 h-4 text-slate-400 shrink-0" />
                    {!isCollapsed && <span>Profile</span>}
                </button>

                {/* Logout */}
                <button
                    type="button"
                    onClick={onLogout}
                    title={isCollapsed ? 'Logout' : undefined}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer ${
                        isCollapsed ? 'justify-center px-0' : ''
                    }`}
                >
                    <LogOut className="w-4 h-4 shrink-0" />
                    {!isCollapsed && <span>Logout</span>}
                </button>

                {/* Desktop Collapse Toggle Button */}
                <div className="hidden lg:block pt-2 border-t border-slate-100">
                    <button
                        type="button"
                        onClick={onToggleCollapse}
                        className="w-full flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors text-xs font-semibold cursor-pointer"
                        title={isCollapsed ? 'Perluas Sidebar' : 'Perkecil Sidebar'}
                    >
                        {isCollapsed ? (
                            <ChevronRight className="w-4 h-4" />
                        ) : (
                            <div className="flex items-center gap-2">
                                <ChevronLeft className="w-4 h-4" />
                                <span className="text-[11px] text-slate-500">Kecilkan Menu</span>
                            </div>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Fixed Sidebar */}
            <aside
                className={`hidden lg:block fixed top-0 left-0 bottom-0 z-30 bg-white border-r border-slate-200 transition-all duration-300 ${
                    isCollapsed ? 'w-20' : 'w-64'
                }`}
            >
                {sidebarContent}
            </aside>

            {/* Mobile Drawer Backdrop */}
            {mobileOpen && (
                <div
                    className="lg:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs"
                    onClick={onCloseMobile}
                />
            )}

            {/* Mobile Drawer */}
            <aside
                className={`lg:hidden fixed top-0 left-0 bottom-0 z-50 w-64 bg-white border-r border-slate-200 shadow-xl transition-transform duration-300 transform ${
                    mobileOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                {sidebarContent}
            </aside>
        </>
    );
}
