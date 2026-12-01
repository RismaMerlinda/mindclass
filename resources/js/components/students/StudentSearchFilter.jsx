import React from 'react';
import { Search, X } from 'lucide-react';

export default function StudentSearchFilter({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  accessFilter,
  onAccessFilterChange,
  sortBy,
  onSortByChange,
  onResetFilters,
}) {
  const hasActiveFilters = search || statusFilter !== 'all' || accessFilter !== 'all' || sortBy !== 'created_at';

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Search by Name / Code / Email */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari nama, ID, atau email..."
            className="w-full pl-9 pr-8 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 text-slate-900 placeholder:text-slate-400 transition-all"
          />
          {search && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter by Status */}
        <div>
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600 text-slate-700 font-medium"
          >
            <option value="all">Semua Status Akun</option>
            <option value="active">Status: Aktif</option>
            <option value="inactive">Status: Nonaktif</option>
          </select>
        </div>

        {/* Filter by Access Method */}
        <div>
          <select
            value={accessFilter}
            onChange={(e) => onAccessFilterChange(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600 text-slate-700 font-medium"
          >
            <option value="all">Semua Metode Akses</option>
            <option value="standard_touch">1. Standard Touch</option>
            <option value="large_button_touch">2. Large Button Touch</option>
            <option value="one_hand_interaction">3. One-Hand Interaction</option>
            <option value="hand_gesture_recognition">4. Hand Gesture Recognition</option>
            <option value="audio_instruction">5. Audio Instruction</option>
          </select>
        </div>

        {/* Sorting */}
        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600 text-slate-700 font-medium"
          >
            <option value="created_at">Urutkan: Tanggal Daftar</option>
            <option value="name">Urutkan: Nama Siswa (A-Z)</option>
            <option value="student_code">Urutkan: ID Siswa</option>
          </select>

          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              title="Reset Filter"
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shrink-0 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
