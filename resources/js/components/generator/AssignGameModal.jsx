import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Send, Loader2, CheckCircle2, AlertCircle, Check } from 'lucide-react';

export default function AssignGameModal({ isOpen, onClose, game, onAssigned }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudentIds, setSelectedStudentIds] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  useEffect(() => {
    const fetchStudentsAndExistingAssignments = async () => {
      try {
        const [stRes, assignRes] = await Promise.all([
          axios.get('/api/teacher/students'),
          axios.get(`/api/teacher/games/${game.id}/assignments`),
        ]);

        if (stRes.data && stRes.data.success) {
          setStudents(stRes.data.data || []);
        }

        if (assignRes.data && assignRes.data.success) {
          const assignedIds = assignRes.data.data.map(a => a.student_id);
          setSelectedStudentIds(assignedIds);
        }
      } catch (err) {
        console.error('Failed to fetch assignment data:', err);
      } finally {
        setLoading(false);
      }
    };

    if (isOpen && game?.id) {
      fetchStudentsAndExistingAssignments();
    }
  }, [isOpen, game]);

  if (!isOpen || !game) return null;

  const handleToggleStudent = (id) => {
    setSelectedStudentIds(prev =>
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedStudentIds.length === students.length) {
      setSelectedStudentIds([]);
    } else {
      setSelectedStudentIds(students.map(s => s.id));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedStudentIds.length === 0) {
      setErrorMsg('Pilih minimal satu siswa untuk penugasan.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const res = await axios.post(`/api/teacher/games/${game.id}/assignments`, {
        student_ids: selectedStudentIds,
      });

      if (res.data && res.data.success) {
        setSuccessMsg(`Permainan berhasil ditugaskan ke ${selectedStudentIds.length} siswa!`);
        if (onAssigned) onAssigned(res.data.data);
        setTimeout(() => {
          onClose();
          setSuccessMsg(null);
        }, 1500);
      }
    } catch (err) {
      console.error('Assign game error:', err);
      setErrorMsg(err.response?.data?.message || 'Gagal menugaskan permainan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-2xl p-6 sm:p-7 max-w-lg w-full shadow-xl border border-slate-200 max-h-[90vh] flex flex-col justify-between overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
              <Send className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Tugaskan Permainan ke Siswa</h3>
              <p className="text-[11px] text-slate-500 truncate max-w-xs">{game.title}</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto py-3 space-y-3 px-1">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700">Daftar Siswa Inklusif:</span>
            <button
              type="button"
              onClick={handleSelectAll}
              className="font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              {selectedStudentIds.length === students.length ? 'Batal Pilih Semua' : 'Pilih Semua Siswa'}
            </button>
          </div>

          {loading ? (
            <div className="space-y-2 animate-pulse">
              {[1, 2, 3].map(i => <div key={i} className="h-12 bg-slate-100 rounded-xl"></div>)}
            </div>
          ) : students.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              Belum ada siswa binaan yang terhubung dengan akun guru Anda.
            </div>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {students.map((st) => {
                const isSelected = selectedStudentIds.includes(st.id);
                return (
                  <div
                    key={st.id}
                    onClick={() => handleToggleStudent(st.id)}
                    className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/50'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{st.name}</p>
                      <p className="text-[10px] text-blue-700 font-medium truncate">
                        Pref. Utama: {st.primary_access_method?.replace(/_/g, ' ') || 'Standard Touch'}
                      </p>
                    </div>

                    <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                      isSelected ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">
            {selectedStudentIds.length} siswa dipilih
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>

            <button
              type="button"
              disabled={submitting || selectedStudentIds.length === 0}
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs disabled:bg-blue-400 transition-all cursor-pointer"
            >
              {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Simpan Penugasan</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
