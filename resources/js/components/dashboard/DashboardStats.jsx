import React from 'react';
import { Users, BookOpen, Gamepad2, Activity, ArrowUpRight } from 'lucide-react';

export default function DashboardStats({ stats, isLoading, loading, onSelectView, onCardClick }) {
    const statData = stats?.stats || stats || {};
    const isBusy = isLoading || loading;
    const handleSelect = onSelectView || onCardClick;

    const cards = [
        {
            title: 'Total Students',
            value: statData?.total_students ?? 0,
            description: 'Siswa terdaftar di kelas inklusi Anda',
            icon: Users,
            iconBg: 'bg-blue-50 text-blue-600 border-blue-100',
            borderHover: 'hover:border-blue-300',
            viewKey: 'students',
        },
        {
            title: 'Learning Materials',
            value: statData?.total_materials ?? 0,
            description: 'Materi kurikulum siap adaptasi',
            icon: BookOpen,
            iconBg: 'bg-blue-50 text-blue-600 border-blue-100',
            borderHover: 'hover:border-blue-300',
            viewKey: 'materials',
        },
        {
            title: 'Generated Games',
            value: statData?.total_games ?? 0,
            description: 'Game edukasi multi-akses terbuat',
            icon: Gamepad2,
            iconBg: 'bg-blue-50 text-blue-600 border-blue-100',
            borderHover: 'hover:border-blue-300',
            viewKey: 'generator',
        },
        {
            title: 'Learning Activities',
            value: statData?.total_activities ?? 0,
            description: 'Sesi interaksi pembelajaran terekam',
            icon: Activity,
            iconBg: 'bg-blue-50 text-blue-600 border-blue-100',
            borderHover: 'hover:border-blue-300',
            viewKey: 'activities',
        },
    ];

    if (isBusy) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                    <div
                        key={i}
                        className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs animate-pulse space-y-3"
                    >
                        <div className="w-10 h-10 rounded-xl bg-slate-100" />
                        <div className="h-3.5 bg-slate-100 rounded w-1/2" />
                        <div className="h-7 bg-slate-200 rounded w-1/3" />
                        <div className="h-3 bg-slate-100 rounded w-3/4" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((card, idx) => {
                const Icon = card.icon;
                return (
                    <div
                        key={idx}
                        onClick={() => handleSelect && handleSelect(card.viewKey)}
                        className={`bg-white rounded-2xl p-5 border border-slate-200 ${card.borderHover} shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer group flex flex-col justify-between`}
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div
                                    className={`w-10 h-10 rounded-xl border flex items-center justify-center ${card.iconBg} transition-colors`}
                                >
                                    <Icon className="w-5 h-5" />
                                </div>
                                <span className="p-1 rounded-lg text-slate-300 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                                    <ArrowUpRight className="w-4 h-4" />
                                </span>
                            </div>

                            <div>
                                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    {card.title}
                                </h3>
                                <div className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
                                    {card.value}
                                </div>
                            </div>
                        </div>

                        <div className="pt-3 mt-2 border-t border-slate-100 text-[11px] text-slate-500">
                            {card.description}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
