import React, { useState } from 'react';
import { UserPlus, LayoutGrid, Table as TableIcon, Users } from 'lucide-react';
import StudentCard from './StudentCard';

export default function StudentList({
  students,
  loading,
  onAddStudent,
  onViewDetail,
  onEdit,
  onToggleStatus,
}) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs animate-pulse space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100"></div>
              <div className="space-y-1.5 flex-1">
                <div className="h-3.5 bg-slate-100 rounded w-2/3"></div>
                <div className="h-3 bg-slate-100 rounded w-1/3"></div>
              </div>
            </div>
            <div className="h-12 bg-slate-50 rounded-xl"></div>
            <div className="h-8 bg-slate-100 rounded-lg"></div>
          </div>
        ))}
      </div>
    );
  }

  const list = students || [];

  if (list.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-xl mx-auto shadow-xs space-y-4">
        <div className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center bg-blue-50 text-blue-600 border border-blue-100">
          <Users className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 uppercase tracking-wider">
            Inklusif &amp; Adaptif
          </span>
          <h3 className="text-lg font-bold text-slate-900">
            No students added yet.
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
            Mulai membangun pengalaman belajar adaptif dengan mendaftarkan siswa pertama Anda. Atur profil kebutuhan motorik dan metode akses adaptif anak dengan Cerebral Palsy.
          </p>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onAddStudent}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Your First Student</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* View Switcher Bar */}
      <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
        <span>Menampilkan <strong className="text-slate-900 font-bold">{list.length}</strong> siswa</span>
        <div className="hidden sm:flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-md transition-colors cursor-pointer ${
              viewMode === 'grid' ? 'bg-white text-blue-700 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
            title="Tampilan Grid Card"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`p-1.5 rounded-md transition-colors cursor-pointer ${
              viewMode === 'table' ? 'bg-white text-blue-700 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
            title="Tampilan Tabel"
          >
            <TableIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onViewDetail={onViewDetail}
              onEdit={onEdit}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 uppercase font-semibold text-[10px]">
                <tr>
                  <th className="px-5 py-3">Siswa</th>
                  <th className="px-5 py-3">Student ID</th>
                  <th className="px-5 py-3">Kelas / Fase</th>
                  <th className="px-5 py-3">Metode Akses Utama</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {list.map((st) => {
                  const initials = st.name
                    ? st.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
                    : 'S';
                  const isActive = st.status === 'active';

                  return (
                    <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                            {initials}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{st.name}</p>
                            <p className="text-[11px] text-slate-400">{st.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 font-mono font-semibold text-slate-600">
                        {st.student_code}
                      </td>
                      <td className="px-5 py-3 text-slate-600">
                        {st.class_grade || 'Kelas Inklusif'}
                      </td>
                      <td className="px-5 py-3">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                          {st.primary_access_method?.replace(/_/g, ' ') || 'Standard Touch'}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-100 text-slate-500 border-slate-200'
                        }`}>
                          {isActive ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onViewDetail(st.id)}
                            className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold transition-all cursor-pointer"
                          >
                            Detail
                          </button>
                          <button
                            onClick={() => onEdit(st)}
                            className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-600 hover:text-blue-600 hover:bg-slate-50 text-[11px] font-semibold cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
