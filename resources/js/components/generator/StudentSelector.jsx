import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Check, Search, CheckSquare, Square } from 'lucide-react';

export default function StudentSelector({ selectedStudentIds, onToggleStudent, onSelectAll }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get('/api/teacher/students');
        if (res.data && res.data.success) {
          setStudents(res.data.data || []);
        }
      } catch (err) {
        console.error('Failed to load students for selector:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const filtered = students.filter(s =>
    (s.name && s.name.toLowerCase().includes(search.toLowerCase())) ||
    (s.student_code && s.student_code.toLowerCase().includes(search.toLowerCase()))
  );

  const allSelected = filtered.length > 0 && filtered.every(s => selectedStudentIds.includes(s.id));

  const handleToggleAll = () => {
    if (allSelected) {
      onSelectAll([]);
    } else {
      const allIds = Array.from(new Set([...selectedStudentIds, ...filtered.map(s => s.id)]));
      onSelectAll(allIds);
    }
  };

  if (loading) {
    return (
      <div className="space-y-3 animate-pulse">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-14 bg-white rounded-xl border border-slate-200 p-3"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Pilih Siswa Penerima Permainan</h3>
          <p className="text-xs text-slate-500">
            Sistem membaca profil kebutuhan akses siswa untuk memetakan variasi game yang paling sesuai.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleAll}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 py-1 px-2.5 rounded-lg border border-blue-200 bg-blue-50/50 cursor-pointer"
          >
            {allSelected ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
            <span>{allSelected ? 'Batal Pilih Semua' : 'Pilih Semua Siswa'}</span>
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari siswa binaan..."
          className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600 placeholder:text-slate-400"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-xs text-slate-500">
          Belum ada siswa terdaftar atau tidak cocok dengan pencarian.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto p-1">
          {filtered.map((st) => {
            const isSelected = selectedStudentIds.includes(st.id);
            const initials = st.name
              ? st.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
              : 'S';

            return (
              <div
                key={st.id}
                onClick={() => onToggleStudent(st.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/50 shadow-xs'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{st.name}</p>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                      <span>{st.student_code}</span>
                      <span>&bull;</span>
                      <span className="text-blue-700 font-semibold truncate">
                        {st.primary_access_method?.replace(/_/g, ' ') || 'Standard Touch'}
                      </span>
                    </div>
                  </div>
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
  );
}
