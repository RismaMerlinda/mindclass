import React from 'react';
import {
  Plus,
  Trash2,
  HelpCircle,
  Volume2,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from 'lucide-react';

export default function QuestionEditor({ questions, onChangeQuestions }) {
  const handleAddQuestion = () => {
    const newQ = {
      id: Date.now(),
      question_text: '',
      question_image: '',
      audio_instruction: '',
      feedback_correct: 'Hebat! Jawabanmu tepat sekali.',
      feedback_incorrect: 'Yuk coba lagi, kamu pasti bisa!',
      options: [
        { option_text: '', is_correct: true },
        { option_text: '', is_correct: false },
        { option_text: '', is_correct: false },
      ],
    };
    onChangeQuestions([...questions, newQ]);
  };

  const handleRemoveQuestion = (idx) => {
    if (questions.length <= 1) return;
    const updated = questions.filter((_, i) => i !== idx);
    onChangeQuestions(updated);
  };

  const handleQuestionChange = (idx, field, val) => {
    const updated = [...questions];
    updated[idx] = { ...updated[idx], [field]: val };
    onChangeQuestions(updated);
  };

  const handleOptionChange = (qIdx, oIdx, val) => {
    const updated = [...questions];
    const opts = [...updated[qIdx].options];
    opts[oIdx] = { ...opts[oIdx], option_text: val };
    updated[qIdx].options = opts;
    onChangeQuestions(updated);
  };

  const handleSetCorrectOption = (qIdx, correctIdx) => {
    const updated = [...questions];
    const opts = updated[qIdx].options.map((opt, i) => ({
      ...opt,
      is_correct: i === correctIdx,
    }));
    updated[qIdx].options = opts;
    onChangeQuestions(updated);
  };

  const handleAddOption = (qIdx) => {
    const updated = [...questions];
    if (updated[qIdx].options.length >= 5) return;
    updated[qIdx].options.push({ option_text: '', is_correct: false });
    onChangeQuestions(updated);
  };

  const handleRemoveOption = (qIdx, oIdx) => {
    const updated = [...questions];
    if (updated[qIdx].options.length <= 2) return;
    updated[qIdx].options = updated[qIdx].options.filter((_, i) => i !== oIdx);
    if (!updated[qIdx].options.some(o => o.is_correct)) {
      updated[qIdx].options[0].is_correct = true;
    }
    onChangeQuestions(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Editor Butir Pertanyaan ({questions.length} Butir)
          </h3>
          <p className="text-xs text-slate-500">
            Tentukan teks stimulus, petunjuk audio, dan opsi jawaban dengan menandai satu jawaban yang benar.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddQuestion}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Butir Soal</span>
        </button>
      </div>

      <div className="space-y-4">
        {questions.map((q, qIdx) => (
          <div
            key={q.id || qIdx}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4 relative"
          >
            {/* Header number & remove */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                Pertanyaan #{qIdx + 1}
              </span>

              {questions.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveQuestion(qIdx)}
                  title="Hapus Pertanyaan Ini"
                  className="p-1 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Question Text & Visual Stimulus */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Teks Pertanyaan / Stimulus *
                </label>
                <input
                  type="text"
                  required
                  value={q.question_text}
                  onChange={(e) => handleQuestionChange(qIdx, 'question_text', e.target.value)}
                  placeholder="Contoh: Berapa jumlah buah apel pada gambar?"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Gambar / Emoji Stimulus (Opsional)
                </label>
                <input
                  type="text"
                  value={q.question_image || ''}
                  onChange={(e) => handleQuestionChange(qIdx, 'question_image', e.target.value)}
                  placeholder="Contoh: 🍎 🍎 🍎 atau URL gambar"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            {/* Audio Instruction */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                <span>Instruksi Suara (Text-to-Speech)</span>
              </label>
              <input
                type="text"
                value={q.audio_instruction || ''}
                onChange={(e) => handleQuestionChange(qIdx, 'audio_instruction', e.target.value)}
                placeholder="Kalimat yang akan dibacakan mesin suara untuk siswa..."
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600"
              />
            </div>

            {/* Options List */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Pilihan Jawaban (Klik radio untuk menandai jawaban benar)</span>
                {q.options.length < 5 && (
                  <button
                    type="button"
                    onClick={() => handleAddOption(qIdx)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Pilihan</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {q.options.map((opt, oIdx) => (
                  <div
                    key={oIdx}
                    className={`flex items-center gap-2.5 p-2 rounded-xl border transition-colors ${
                      opt.is_correct
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`correct_q_${qIdx}`}
                      checked={opt.is_correct}
                      onChange={() => handleSetCorrectOption(qIdx, oIdx)}
                      title="Tandai sebagai jawaban yang benar"
                      className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    />

                    <input
                      type="text"
                      required
                      value={opt.option_text}
                      onChange={(e) => handleOptionChange(qIdx, oIdx, e.target.value)}
                      placeholder={`Pilihan ${String.fromCharCode(65 + oIdx)}...`}
                      className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                    />

                    {opt.is_correct ? (
                      <span className="text-[10px] font-semibold text-emerald-700 px-2 py-0.5 rounded-md bg-emerald-100 shrink-0">
                        Jawaban Benar
                      </span>
                    ) : (
                      q.options.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveOption(qIdx, oIdx)}
                          className="p-1 text-slate-400 hover:text-red-500 cursor-pointer"
                          title="Hapus opsi ini"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
