import React from 'react';
import { UserPlus, BookPlus, Sparkles, ArrowRight } from 'lucide-react';

export default function QuickActions({ onAddStudent, onCreateMaterial, onGenerateGame }) {
  const actions = [
    {
      id: 'add-student',
      title: 'Tambah Siswa Baru',
      description: 'Daftarkan akun siswa inklusif dan tetapkan kebutuhan akses adaptifnya.',
      icon: UserPlus,
      bgColor: 'bg-white hover:border-blue-300 border-slate-200',
      iconBg: 'bg-blue-600 text-white',
      textColor: 'text-slate-900',
      buttonText: 'Tambah Siswa',
      onClick: onAddStudent,
    },
    {
      id: 'create-material',
      title: 'Buat Materi Pembelajaran',
      description: 'Unggah atau susun materi kurikulum baru untuk diadaptasi ke dalam game edukasi.',
      icon: BookPlus,
      bgColor: 'bg-white hover:border-blue-300 border-slate-200',
      iconBg: 'bg-blue-600 text-white',
      textColor: 'text-slate-900',
      buttonText: 'Buat Materi',
      onClick: onCreateMaterial,
    },
    {
      id: 'generate-game',
      title: 'Generate Adaptive Game',
      description: 'Hasilkan permainan pembelajaran adaptif secara otomatis berbasis profil motorik siswa.',
      icon: Sparkles,
      bgColor: 'bg-white hover:border-blue-300 border-slate-200',
      iconBg: 'bg-blue-600 text-white',
      textColor: 'text-slate-900',
      buttonText: 'Generate Game AI',
      badge: 'AI Powered',
      onClick: onGenerateGame,
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
      <div className="mb-4">
        <h3 className="text-base font-bold text-slate-900">Aksi Cepat (Quick Actions)</h3>
        <p className="text-xs text-slate-500">Mulai langkah penting pembelajaran inklusif dengan satu klik</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <div
              key={act.id}
              className={`rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between group shadow-xs hover:shadow-sm ${act.bgColor}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-xs ${act.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {act.badge && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 tracking-wider uppercase">
                      {act.badge}
                    </span>
                  )}
                </div>
                <h4 className={`text-sm font-bold mb-1 ${act.textColor}`}>{act.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">{act.description}</p>
              </div>

              <button
                onClick={act.onClick}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-blue-600 hover:text-white text-slate-700 text-xs font-semibold border border-slate-200 shadow-xs transition-all duration-200 flex items-center justify-center gap-1.5 group-hover:border-blue-600 cursor-pointer"
              >
                <span>{act.buttonText}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
