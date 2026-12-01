import React from 'react';
import { Users, UserPlus, ArrowRight, Mail } from 'lucide-react';

export default function RecentStudents({ students, loading, onAddStudent, onViewAll }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs animate-pulse">
        <div className="h-5 w-40 bg-slate-200 rounded mb-4"></div>
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
              <div className="w-9 h-9 rounded-full bg-slate-200"></div>
              <div className="flex-1 space-y-1">
                <div className="h-3.5 w-32 bg-slate-200 rounded"></div>
                <div className="h-3 w-48 bg-slate-100 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const list = Array.isArray(students) ? students : [];

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col h-full">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Siswa Terbaru</h3>
            <p className="text-xs text-slate-500">Daftar siswa inklusif yang terhubung</p>
          </div>
        </div>

        {list.length > 0 && (
          <button
            onClick={onViewAll}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors cursor-pointer"
          >
            Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
            <Users className="w-5 h-5" />
          </div>
          <h4 className="text-xs font-bold text-slate-800">Belum Ada Siswa Terdaftar</h4>
          <p className="text-xs text-slate-500 max-w-xs mt-1 mb-4">
            Tambahkan profil siswa berkebutuhan khusus (CP) untuk mulai memberikan materi dan game adaptif.
          </p>
          <button
            onClick={onAddStudent}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            Tambah Siswa Pertama
          </button>
        </div>
      ) : (
        <div className="space-y-2 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            {list.map((student) => {
              const initials = student.name
                ? student.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
                : 'S';

              return (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-slate-100 transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs shrink-0">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                        {student.name}
                      </p>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 truncate">
                        <span className="flex items-center gap-1 truncate">
                          <Mail className="w-3 h-3 text-slate-400" />
                          {student.email}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0 pl-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {student.status || 'Aktif'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
