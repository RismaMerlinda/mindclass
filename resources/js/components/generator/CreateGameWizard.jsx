import React, { useState } from 'react';
import axios from 'axios';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  AlertCircle,
  Sparkles
} from 'lucide-react';

import GameTemplateSelector from './GameTemplateSelector';
import QuestionEditor from './QuestionEditor';
import StudentSelector from './StudentSelector';
import AccessMethodSelector from './AccessMethodSelector';

export default function CreateGameWizard({ onCancel, onGameCreated }) {
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [form, setForm] = useState({
    title: '',
    subject: 'Matematika',
    topic: 'Pengenalan Bilangan & Konsep Berhitung',
    learning_objective: 'Siswa dapat mengenali dan mencocokkan angka dengan benar.',
    description: 'Permainan edukatif adaptif multi-akses untuk anak dengan Cerebral Palsy.',
    grade_level: 'Fase A (Inklusif)',
    estimated_duration: '10 Menit',
    material_id: null,
    game_template_id: 'multiple_choice',
    questions: [
      {
        id: 1,
        question_text: 'Berapa jumlah buah apel pada gambar: 🍎 🍎 🍎 ?',
        question_image: '🍎 🍎 🍎',
        audio_instruction: 'Hitunglah jumlah buah apel merah.',
        feedback_correct: 'Tepat sekali! Jumlah apelnya ada tiga.',
        feedback_incorrect: 'Yuk hitung lagi satu-satu.',
        options: [
          { option_text: '2', is_correct: false },
          { option_text: '3', is_correct: true },
          { option_text: '4', is_correct: false },
        ],
      },
      {
        id: 2,
        question_text: 'Pilihlah simbol angka lima (5):',
        question_image: '🖐️',
        audio_instruction: 'Pilihlah angka lima.',
        feedback_correct: 'Pintar! Itu adalah angka 5.',
        feedback_incorrect: 'Perhatikan bentuk angka lima ya.',
        options: [
          { option_text: '3', is_correct: false },
          { option_text: '5', is_correct: true },
          { option_text: '8', is_correct: false },
        ],
      },
      {
        id: 3,
        question_text: 'Manakah angka yang paling besar nilainya?',
        question_image: '⭐',
        audio_instruction: 'Pilih angka yang paling besar.',
        feedback_correct: 'Luar biasa! Angka 9 adalah yang paling besar.',
        feedback_incorrect: 'Coba perhatikan nilai masing-masing angka.',
        options: [
          { option_text: '1', is_correct: false },
          { option_text: '9', is_correct: true },
          { option_text: '4', is_correct: false },
        ],
      },
    ],
    student_ids: [],
    access_methods: ['standard_touch', 'large_button_touch', 'one_hand_interaction', 'audio_instruction'],
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const steps = [
    { num: 1, label: 'Info Materi' },
    { num: 2, label: 'Pilih Template' },
    { num: 3, label: 'Editor Pertanyaan' },
    { num: 4, label: 'Pilih Siswa' },
    { num: 5, label: 'Metode Akses' },
  ];

  const handleNext = () => {
    setErrorMsg(null);
    if (currentStep === 1) {
      if (!form.title.trim()) {
        setErrorMsg('Judul permainan wajib diisi.');
        return;
      }
    }
    if (currentStep === 3) {
      if (form.questions.length < 3) {
        setErrorMsg('Minimal sediakan 3 pertanyaan untuk membuat permainan adaptif.');
        return;
      }
      for (let i = 0; i < form.questions.length; i++) {
        if (!form.questions[i].question_text.trim()) {
          setErrorMsg(`Pertanyaan nomor ${i + 1} belum memiliki teks.`);
          return;
        }
        if (!form.questions[i].options.some(o => o.is_correct)) {
          setErrorMsg(`Pertanyaan nomor ${i + 1} harus memiliki minimal 1 jawaban benar.`);
          return;
        }
      }
    }
    if (currentStep === 5) {
      if (form.access_methods.length === 0) {
        setErrorMsg('Pilih minimal satu metode akses pembelajaran.');
        return;
      }
    }

    if (currentStep < 5) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setErrorMsg(null);
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onCancel();
    }
  };

  const handleSubmit = async (publishImmediately = true) => {
    setSubmitting(true);
    setErrorMsg(null);

    const payload = {
      title: form.title,
      description: form.description,
      game_template_id: form.game_template_id,
      status: publishImmediately ? 'published' : 'draft',
      material: {
        title: form.title,
        subject: form.subject,
        topic: form.topic,
        learning_objective: form.learning_objective,
        grade_level: form.grade_level,
        estimated_duration: form.estimated_duration,
      },
      questions: form.questions,
      access_methods: form.access_methods,
      student_ids: form.student_ids,
    };

    try {
      const res = await axios.post('/api/teacher/games', payload);
      if (res.data && res.data.success) {
        onGameCreated(res.data.data);
      }
    } catch (err) {
      console.error('Failed to create adaptive game:', err);
      const msg = err.response?.data?.message || 'Gagal menyimpan dan menghasilkan permainan adaptif.';
      setErrorMsg(msg);
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Cancel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">Wizard Pembuatan Permainan Edukatif Adaptif</h2>
          <p className="text-xs text-slate-500">
            One Learning Material &rarr; Multiple Adaptive Game Variants
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 py-1.5 px-3 rounded-xl border border-slate-200 self-start sm:self-auto cursor-pointer"
        >
          Batalkan &amp; Kembali
        </button>
      </div>

      {/* 5-Step Progress Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between relative overflow-x-auto pb-1">
          {steps.map((st, i) => {
            const isCompleted = currentStep > st.num;
            const isCurrent = currentStep === st.num;

            return (
              <div key={st.num} className="flex items-center gap-2 shrink-0 px-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : isCurrent
                      ? 'bg-blue-600 text-white ring-2 ring-blue-100'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5" /> : st.num}
                </div>
                <span className={`text-xs font-semibold hidden sm:inline ${
                  isCurrent ? 'text-slate-900 font-bold' : 'text-slate-400'
                }`}>
                  {st.label}
                </span>
                {i < steps.length - 1 && (
                  <div className="w-8 sm:w-12 h-0.5 bg-slate-200 mx-1 hidden md:block"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Alert Error */}
      {errorMsg && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* STEP BODY */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
        {/* STEP 1: BASIC INFORMATION */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Langkah 1: Informasi Dasar Materi Pembelajaran</h3>
              <p className="text-xs text-slate-500">Tentukan topik, tujuan instruksional, dan estimasi waktu belajar.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Judul Permainan / Materi *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Contoh: Mengenal Angka 1-10 &amp; Berhitung Ceria"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Mata Pelajaran *</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Matematika / Tematik"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Topik Pembelajaran</label>
                <input
                  type="text"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  placeholder="Pengenalan Simbol Angka"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tingkat Kelas / Fase</label>
                <input
                  type="text"
                  value={form.grade_level}
                  onChange={(e) => setForm({ ...form, grade_level: e.target.value })}
                  placeholder="Fase A (Inklusif)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Estimasi Durasi Belajar</label>
                <input
                  type="text"
                  value={form.estimated_duration}
                  onChange={(e) => setForm({ ...form, estimated_duration: e.target.value })}
                  placeholder="10 Menit"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Tujuan Pembelajaran (Learning Objective)</label>
                <textarea
                  rows="2"
                  value={form.learning_objective}
                  onChange={(e) => setForm({ ...form, learning_objective: e.target.value })}
                  placeholder="Siswa mampu mengenali dan membedakan bilangan secara mandiri..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600 resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: SELECT GAME TEMPLATE */}
        {currentStep === 2 && (
          <GameTemplateSelector
            selectedTemplate={form.game_template_id}
            onSelectTemplate={(tpl) => setForm({ ...form, game_template_id: tpl })}
          />
        )}

        {/* STEP 3: ADD QUESTIONS AND CONTENT */}
        {currentStep === 3 && (
          <QuestionEditor
            questions={form.questions}
            onChangeQuestions={(qs) => setForm({ ...form, questions: qs })}
          />
        )}

        {/* STEP 4: SELECT STUDENTS */}
        {currentStep === 4 && (
          <StudentSelector
            selectedStudentIds={form.student_ids}
            onToggleStudent={(id) => {
              const updated = form.student_ids.includes(id)
                ? form.student_ids.filter(sid => sid !== id)
                : [...form.student_ids, id];
              setForm({ ...form, student_ids: updated });
            }}
            onSelectAll={(ids) => setForm({ ...form, student_ids: ids })}
          />
        )}

        {/* STEP 5: CONFIGURE ACCESS METHODS */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <AccessMethodSelector
              selectedMethods={form.access_methods}
              onToggleMethod={(methodKey) => {
                const updated = form.access_methods.includes(methodKey)
                  ? form.access_methods.filter(m => m !== methodKey)
                  : [...form.access_methods, methodKey];
                setForm({ ...form, access_methods: updated });
              }}
              onSelectAllMethods={() => {
                if (form.access_methods.length === 5) {
                  setForm({ ...form, access_methods: ['standard_touch'] });
                } else {
                  setForm({
                    ...form,
                    access_methods: ['standard_touch', 'large_button_touch', 'one_hand_interaction', 'hand_gesture_recognition', 'audio_instruction'],
                  });
                }
              }}
            />

            {/* Summary Review of Selected Parameters */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <h4 className="font-semibold text-slate-900">Ringkasan Game yang Akan Digenerate:</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-600">
                <div>
                  <span className="text-slate-400 block text-[10px]">Judul:</span>
                  <span className="font-semibold text-slate-900">{form.title}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Template:</span>
                  <span className="font-semibold text-slate-900">{form.game_template_id}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Jumlah Soal:</span>
                  <span className="font-semibold text-emerald-600">{form.questions.length} Pertanyaan</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Target Siswa:</span>
                  <span className="font-semibold text-blue-600">{form.student_ids.length} Siswa Terpilih</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* WIZARD CONTROLS */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{currentStep === 1 ? 'Batalkan' : 'Kembali'}</span>
          </button>

          <div className="flex items-center gap-2">
            {currentStep < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
              >
                <span>Lanjutkan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleSubmit(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Simpan Draft
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleSubmit(true)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all disabled:bg-blue-400 cursor-pointer"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>Generate Game &amp; Publikasikan</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
