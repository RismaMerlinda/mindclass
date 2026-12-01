import React from 'react';
import { BarChart3, Calendar, Sparkles } from 'lucide-react';

export default function ActivityChart({ data, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs animate-pulse">
        <div className="h-5 w-48 bg-slate-200 rounded mb-2"></div>
        <div className="h-3.5 w-72 bg-slate-100 rounded mb-6"></div>
        <div className="h-44 w-full bg-slate-50 rounded-xl flex items-end justify-between p-4 gap-3">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-slate-200 rounded-t-lg" style={{ height: `${20 + (i * 10)}%` }}></div>
              <div className="w-8 h-3 bg-slate-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const items = Array.isArray(data) ? data : (data?.trend && Array.isArray(data.trend) ? data.trend : []);
  const maxSessions = Math.max(...items.map(d => (d.count ?? d.sessions ?? 0)), 5);
  const totalWeekSessions = items.reduce((acc, d) => acc + (d.count ?? d.sessions ?? 0), 0);

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Aktivitas Pembelajaran (7 Hari Terakhir)</h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Frekuensi sesi pembelajaran adaptif yang diselesaikan oleh siswa inklusi Anda
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold self-start sm:self-auto border border-blue-100">
          <Calendar className="w-3.5 h-3.5" />
          <span>Total Sesi Minggu Ini: {totalWeekSessions}</span>
        </div>
      </div>

      {totalWeekSessions === 0 ? (
        <div className="h-52 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
            <Sparkles className="w-5 h-5" />
          </div>
          <h4 className="text-xs font-bold text-slate-800">Belum Ada Sesi Aktivitas Terdata</h4>
          <p className="text-xs text-slate-500 max-w-sm mt-1">
            Sesi aktivitas akan otomatis tercatat setiap kali siswa menyelesaikan permainan edukatif adaptif di MINDCLASS.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="h-48 w-full flex items-end justify-between gap-2 sm:gap-4 pt-4 px-2">
            {items.map((item, idx) => {
              const count = item.count ?? item.sessions ?? 0;
              const heightPercent = maxSessions > 0 ? Math.round((count / maxSessions) * 100) : 0;
              const labelText = item.short_label || item.day || item.label || item.date;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] font-medium py-1 px-2 rounded mb-1.5 pointer-events-none whitespace-nowrap shadow-xs">
                    {count} sesi ({item.label || item.date})
                  </div>
                  
                  <div className="w-full max-w-[38px] bg-blue-50 hover:bg-blue-100 rounded-t-lg transition-all relative flex items-end justify-center pb-1 h-full max-h-[140px]">
                    <div
                      className="w-full bg-blue-600 hover:bg-blue-700 rounded-t-lg transition-all duration-300 shadow-xs"
                      style={{ height: `${Math.max(heightPercent, 8)}%` }}
                    >
                      {count > 0 && (
                        <span className="block text-center text-[10px] font-bold text-white pt-0.5">
                          {count}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="text-[11px] font-medium text-slate-600 mt-2 truncate w-full text-center">
                    {labelText}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>Sumbu: Sesi per hari</span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block"></span>
              Sesi Adaptif Selesai
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
