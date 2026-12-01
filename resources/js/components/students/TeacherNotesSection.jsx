import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, Send, Loader2, Calendar } from 'lucide-react';

export default function TeacherNotesSection({ studentId, studentName }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newNote, setNewNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchNotes = async () => {
    try {
      const res = await axios.get(`/api/teacher/students/${studentId}/notes`);
      if (res.data && res.data.success) {
        setNotes(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch notes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (studentId) {
      fetchNotes();
    }
  }, [studentId]);

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    setSubmitting(true);
    try {
      const res = await axios.post(`/api/teacher/students/${studentId}/notes`, {
        note: newNote,
      });
      if (res.data && res.data.success) {
        setNewNote('');
        fetchNotes();
      }
    } catch (err) {
      console.error('Failed to add note:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Add Note Form */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
        <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
          <FileText className="w-4 h-4 text-blue-600" />
          <span>Tambah Catatan Pendampingan untuk {studentName}</span>
        </h4>
        <p className="text-xs text-slate-500">
          Catat respons motorik siswa, preferensi interaksi yang nyaman, kendala tombol, atau strategi bimbingan.
        </p>

        <form onSubmit={handleAddNote} className="space-y-3 pt-1">
          <textarea
            rows="3"
            required
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Tuliskan catatan pendampingan siswa di sini..."
            className="w-full p-3 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600 text-slate-900 resize-none"
          />

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting || !newNote.trim()}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs flex items-center gap-2 disabled:bg-blue-400 transition-all cursor-pointer"
            >
              {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>Simpan Catatan</span>
            </button>
          </div>
        </form>
      </div>

      {/* Notes Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-100">
          <h4 className="text-xs font-bold text-slate-900">Riwayat Catatan Guru ({notes.length})</h4>
        </div>

        {notes.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            Belum ada catatan observasi guru untuk siswa ini.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {notes.map((n) => (
              <div key={n.id} className="p-4 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-semibold text-slate-700">{n.teacher_name || 'Guru Pendamping'}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {n.created_at ? new Date(n.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-'}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">{n.note}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
