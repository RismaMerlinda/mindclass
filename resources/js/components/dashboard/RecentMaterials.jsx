import React from 'react';
import { BookOpen, PlusCircle, ArrowRight, Calendar, Layers } from 'lucide-react';

export default function RecentMaterials({ materials, loading, onCreateMaterial, onViewAll }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs animate-pulse">
        <div className="h-5 w-44 bg-slate-200 rounded mb-4"></div>
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="p-3 rounded-xl bg-slate-50 space-y-2">
              <div className="h-3.5 w-40 bg-slate-200 rounded"></div>
              <div className="h-3 w-24 bg-slate-100 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const list = Array.isArray(materials) ? materials : [];

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col h-full">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Materi Pembelajaran</h3>
            <p className="text-xs text-slate-500">Materi kurikulum dan stimulus adaptif</p>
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
            <BookOpen className="w-5 h-5" />
          </div>
          <h4 className="text-xs font-bold text-slate-800">Belum Ada Materi</h4>
          <p className="text-xs text-slate-500 max-w-xs mt-1 mb-4">
            Buat materi pembelajaran pertama Anda agar sistem adaptif dapat menghasilkan game edukasi untuk siswa.
          </p>
          <button
            onClick={onCreateMaterial}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            Buat Materi Pertama
          </button>
        </div>
      ) : (
        <div className="space-y-2 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            {list.map((material) => {
              const dateDisplay = material.created_date_formatted || (material.created_at ? new Date(material.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-');
              return (
                <div
                  key={material.id}
                  className="p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                        {material.title}
                      </h4>
                      {material.description && (
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {material.description}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-100 shrink-0">
                      {material.subject}
                    </span>
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1 text-slate-500 font-medium">
                      <Layers className="w-3 h-3 text-slate-400" />
                      Status: {material.status || 'Aktif'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {dateDisplay}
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
