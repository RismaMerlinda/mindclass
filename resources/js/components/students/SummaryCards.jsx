import React from 'react';
import { Users, UserCheck, Sliders, CalendarPlus } from 'lucide-react';

export default function SummaryCards({ summary, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs animate-pulse space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100"></div>
            <div className="h-4 bg-slate-100 rounded w-1/2"></div>
            <div className="h-7 bg-slate-200 rounded w-1/3"></div>
          </div>
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: 'Total Students',
      subtitle: 'Siswa Inklusif Binaan',
      value: summary?.total_students ?? 0,
      icon: Users,
      bgIcon: 'bg-blue-50 text-blue-600 border-blue-100',
      tag: 'Terdaftar',
      tagColor: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: 'Active Students',
      subtitle: 'Akun Belajar Aktif',
      value: summary?.active_students ?? 0,
      icon: UserCheck,
      bgIcon: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      tag: 'Siap Belajar',
      tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: 'Access Preferences',
      subtitle: 'Telah Dikonfigurasi',
      value: summary?.with_preferences ?? 0,
      icon: Sliders,
      bgIcon: 'bg-blue-50 text-blue-600 border-blue-100',
      tag: 'Multi-Akses',
      tagColor: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: 'Students Added Recently',
      subtitle: '30 Hari Terakhir',
      value: summary?.recently_added ?? 0,
      icon: CalendarPlus,
      bgIcon: 'bg-amber-50 text-amber-600 border-amber-100',
      tag: 'Bulan Ini',
      tagColor: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div
            key={i}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all duration-200 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold border ${c.bgIcon}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${c.tagColor}`}>
                {c.tag}
              </span>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{c.title}</p>
              <div className="text-2xl font-bold text-slate-900 tracking-tight my-0.5">
                {c.value}
              </div>
              <p className="text-[11px] text-slate-500 font-medium">{c.subtitle}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
