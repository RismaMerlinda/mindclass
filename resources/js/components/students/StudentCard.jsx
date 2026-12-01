import React from 'react';
import { Eye, Edit3, Power } from 'lucide-react';

export default function StudentCard({ student, onViewDetail, onEdit, onToggleStatus }) {
  const methodConfig = {
    standard_touch: {
      label: 'Standard Touch',
      bg: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    large_button_touch: {
      label: 'Large Button Touch',
      bg: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    one_hand_interaction: {
      label: 'One-Hand Interaction',
      bg: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    hand_gesture_recognition: {
      label: 'Hand Gesture',
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    audio_instruction: {
      label: 'Audio Instruction',
      bg: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  };

  const currentMethod = methodConfig[student.primary_access_method] || methodConfig.standard_touch;

  const initials = student.name
    ? student.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : 'S';

  const isActive = student.status === 'active';

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between group">
      <div>
        {/* Header: Avatar, Name, Code & Status */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                {student.name}
              </h4>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-mono mt-0.5">
                <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold text-[10px]">
                  {student.student_code}
                </span>
              </div>
            </div>
          </div>

          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 border ${
              isActive
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-slate-100 text-slate-500 border-slate-200'
            }`}
          >
            {isActive ? 'Aktif' : 'Nonaktif'}
          </span>
        </div>

        {/* Details: Email, Class & Access Method */}
        <div className="space-y-2 py-3 border-y border-slate-100 text-xs">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-slate-400 text-[11px]">Email:</span>
            <span className="font-medium truncate max-w-[170px]" title={student.email}>
              {student.email}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-600">
            <span className="text-slate-400 text-[11px]">Kelas:</span>
            <span className="font-semibold text-slate-700">
              {student.class_grade || 'Kelas Inklusif'}
            </span>
          </div>

          <div className="flex items-center justify-between pt-0.5">
            <span className="text-slate-400 text-[11px]">Metode:</span>
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${currentMethod.bg}`}>
              {currentMethod.label}
            </span>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-3 mt-1 flex items-center justify-between gap-2">
        <button
          onClick={() => onViewDetail(student.id)}
          className="flex-1 py-1.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Lihat Detail</span>
        </button>

        <button
          onClick={() => onEdit(student)}
          title="Edit Data Siswa"
          className="p-1.5 rounded-xl border border-slate-200 text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onToggleStatus(student)}
          title={isActive ? 'Nonaktifkan Siswa' : 'Aktifkan Siswa'}
          className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
            isActive
              ? 'border-slate-200 text-slate-400 hover:text-red-600 hover:bg-red-50'
              : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
          }`}
        >
          <Power className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
