import React, { useState } from 'react';
import {
  Sparkles,
  Plus,
  Search,
  Filter,
  Eye,
  Send,
  CheckCircle2,
  Calendar,
  Layers,
  Users,
  Gamepad2,
  HelpCircle,
  Sliders
} from 'lucide-react';

export default function GameLibrary({
  games,
  loading,
  onCreateNewGame,
  onPreviewGame,
  onAssignGame,
  onPublishGame,
}) {
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const list = games || [];

  const filtered = list.filter((g) => {
    const matchSearch =
      !search ||
      g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.subject.toLowerCase().includes(search.toLowerCase()) ||
      (g.topic && g.topic.toLowerCase().includes(search.toLowerCase()));

    const matchSubject = subjectFilter === 'all' || g.subject === subjectFilter;
    const matchStatus = statusFilter === 'all' || g.status === statusFilter;

    return matchSearch && matchSubject && matchStatus;
  });

  const subjects = Array.from(new Set(list.map(g => g.subject).filter(Boolean)));

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs animate-pulse space-y-3">
            <div className="h-4 bg-slate-100 rounded w-1/2"></div>
            <div className="h-6 bg-slate-200 rounded w-3/4"></div>
            <div className="h-14 bg-slate-50 rounded-xl"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Adaptive Game Generator
            </h2>
            <span className="text-[10px] font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
              AI Engine Ready
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Create personalized learning games from one material and adapt the interaction experience to each student&apos;s needs.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateNewGame}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Game</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari permainan berdasarkan judul, mata pelajaran, atau topik..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600 text-slate-900 placeholder:text-slate-400"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600 text-slate-700 font-medium"
          >
            <option value="all">Semua Mata Pelajaran</option>
            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600 text-slate-700 font-medium"
          >
            <option value="all">Semua Status</option>
            <option value="published">Dipublikasikan</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Games Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-xl mx-auto shadow-xs space-y-3">
          <div className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center bg-blue-50 text-blue-600 border border-blue-100">
            <Gamepad2 className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">
              Belum Ada Permainan Pembelajaran
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
              {list.length === 0
                ? 'Generate game edukatif adaptif pertama Anda. AI MINDCLASS akan menyusun stimulus visual dan konfigurasi akses motorik secara otomatis.'
                : 'Tidak ada permainan yang cocok dengan kata kunci pencarian Anda.'}
            </p>
          </div>

          {list.length === 0 && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onCreateNewGame}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Buat Game Pertama Anda</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((game) => {
            const isPublished = game.status === 'published';
            return (
              <div
                key={game.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar: Subject, Template & Status */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                      {game.subject}
                    </span>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                        isPublished
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      {isPublished ? 'Aktif' : 'Draft'}
                    </span>
                  </div>

                  {/* Title & Topic */}
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-1">
                    {game.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                    {game.description || game.topic || 'Permainan adaptif inklusif.'}
                  </p>

                  {/* Meta stats */}
                  <div className="grid grid-cols-2 gap-2 py-2.5 border-y border-slate-100 text-[11px] text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                      <span>{game.questions_count ?? game.total_questions ?? 0} Pertanyaan</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-blue-600" />
                      <span>{game.variants_count ?? (game.access_methods ? game.access_methods.length : 1)} Variasi Akses</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-blue-600" />
                      <span>{game.assignments_count ?? 0} Siswa Ditugaskan</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-blue-600" />
                      <span>{game.created_at ? new Date(game.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '-'}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="pt-3 mt-1 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onPreviewGame(game)}
                    className="flex-1 py-1.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview &amp; Play</span>
                  </button>

                  <button
                    onClick={() => onAssignGame(game)}
                    title="Tugaskan ke Siswa"
                    className="py-1.5 px-3 rounded-xl border border-slate-200 text-slate-700 hover:text-blue-600 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Tugaskan</span>
                  </button>

                  {!isPublished && (
                    <button
                      onClick={() => onPublishGame(game)}
                      title="Publikasikan Game"
                      className="p-1.5 rounded-xl border border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
