import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Gamepad2, Trophy, Clock, Sparkles } from 'lucide-react';

export default function LearningActivitySummary({ studentId, studentName }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`/api/teacher/students/${studentId}/learning-activities`);
        if (res.data && res.data.success) {
          setData(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch student activities:', err);
      } finally {
        setLoading(false);
      }
    };

    if (studentId) {
      fetchActivities();
    }
  }, [studentId]);

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-20 bg-white rounded-2xl border border-slate-200 p-4"></div>
          ))}
        </div>
        <div className="h-44 bg-white rounded-2xl border border-slate-200 p-4"></div>
      </div>
    );
  }

  const summary = data?.summary || { total_sessions: 0, completed_games: 0, average_score: 0 };
  const activities = data?.data || [];

  return (
    <div className="space-y-5">
      {/* 3 Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Sesi</p>
            <h4 className="text-xl font-bold text-slate-900">{summary.total_sessions}</h4>
            <p className="text-[11px] text-slate-500">Sesi interaksi adaptif</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center font-bold">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Game Selesai</p>
            <h4 className="text-xl font-bold text-slate-900">{summary.completed_games}</h4>
            <p className="text-[11px] text-slate-500">Permainan dituntaskan</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center font-bold">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Rata-rata Skor</p>
            <h4 className="text-xl font-bold text-slate-900">{summary.average_score}</h4>
            <p className="text-[11px] text-slate-500">Tingkat keberhasilan</p>
          </div>
        </div>
      </div>

      {/* Activity Log List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-900">Riwayat Pembelajaran Adaptif</h4>
          <span className="text-xs text-slate-500">Total {activities.length} aktivitas tercatat</span>
        </div>

        {activities.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">
            Belum ada aktivitas belajar atau sesi permainan yang diselesaikan oleh siswa ini.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {activities.map((act) => (
              <div key={act.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div>
                  <h5 className="text-xs font-bold text-slate-900">{act.game_title || 'Permainan Adaptif'}</h5>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Metode: {act.access_method_used || 'Standard Touch'} &bull; {act.created_at ? new Date(act.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-blue-600">{act.score ?? 0} poin</span>
                  <p className="text-[10px] text-slate-400">{act.duration_seconds ? `${act.duration_seconds} detik` : '-'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
