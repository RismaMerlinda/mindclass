import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Volume2,
  Camera,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Trophy,
  MousePointerClick,
  Maximize2,
  Hand,
  Sliders,
  ChevronRight,
  Send,
} from 'lucide-react';

export default function GamePreview({ game, onBack, onAssign }) {
  const [selectedVariantMethod, setSelectedVariantMethod] = useState(
    game?.access_methods?.[0] || 'standard_touch'
  );
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const [isSpeaking, setIsSpeaking] = useState(false);

  const questions = game?.material?.questions || [];
  const activeQuestion = questions[currentQIndex] || null;
  const currentVariant = game?.variants?.find(v => v.access_method === selectedVariantMethod);
  const config = currentVariant?.configuration || {};

  const speakText = (text) => {
    if (!text || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = config.speech_synthesis_rate || 0.9;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis unavailable:', e);
    }
  };

  useEffect(() => {
    if (activeQuestion && selectedVariantMethod === 'audio_instruction') {
      const speechPrompt = activeQuestion.audio_instruction || activeQuestion.question_text;
      speakText(speechPrompt);
    }
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [currentQIndex, selectedVariantMethod, activeQuestion]);

  const handleSelectOption = (oIdx, option) => {
    if (hasAnswered) return;
    setSelectedOptionIndex(oIdx);
    setHasAnswered(true);

    if (option.is_correct) {
      setScore(prev => prev + 1);
      if (selectedVariantMethod === 'audio_instruction') {
        speakText(activeQuestion?.feedback_correct || 'Jawaban benar!');
      }
    } else {
      if (selectedVariantMethod === 'audio_instruction') {
        speakText(activeQuestion?.feedback_incorrect || 'Yuk coba lagi!');
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex + 1 < questions.length) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedOptionIndex(null);
      setHasAnswered(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQIndex(0);
    setSelectedOptionIndex(null);
    setHasAnswered(false);
    setScore(0);
    setIsCompleted(false);
  };

  const variantTabs = [
    { key: 'standard_touch', name: 'Standard Touch', icon: MousePointerClick },
    { key: 'large_button_touch', name: 'Large Button', icon: Maximize2 },
    { key: 'one_hand_interaction', name: 'One-Hand', icon: Hand },
    { key: 'hand_gesture_recognition', name: 'Gesture (Camera)', icon: Camera },
    { key: 'audio_instruction', name: 'Audio Guided', icon: Volume2 },
  ];

  const availableVariantKeys = game?.variants?.map(v => v.access_method) || game?.access_methods || ['standard_touch'];

  return (
    <div className="space-y-6">
      {/* Top Bar Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-xl border border-slate-200 bg-white hover:text-blue-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">{game?.title}</h2>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase">
                Interactive Preview
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Uji coba permainan langsung dengan 5 konfigurasi adaptif sebelum ditugaskan ke siswa.
            </p>
          </div>
        </div>

        {onAssign && (
          <button
            type="button"
            onClick={() => onAssign(game)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all self-start sm:self-auto cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Tugaskan ke Siswa</span>
          </button>
        )}
      </div>

      {/* Adaptive Variant Switcher Tabs */}
      <div className="bg-white rounded-2xl p-2.5 border border-slate-200 shadow-xs flex items-center gap-2 overflow-x-auto">
        <span className="text-xs font-semibold text-slate-400 pl-2 shrink-0 flex items-center gap-1">
          <Sliders className="w-3.5 h-3.5" />
          <span>Variasi Akses:</span>
        </span>
        {variantTabs.map((vt) => {
          const Icon = vt.icon;
          const isSelected = selectedVariantMethod === vt.key;
          const isGenerated = availableVariantKeys.includes(vt.key);

          return (
            <button
              key={vt.key}
              type="button"
              onClick={() => {
                setSelectedVariantMethod(vt.key);
                handleRestart();
              }}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-xs font-bold'
                  : isGenerated
                  ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  : 'bg-slate-50 text-slate-400 opacity-60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{vt.name}</span>
              {isSelected && <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full">Aktif</span>}
            </button>
          );
        })}
      </div>

      {/* Interactive Game Player Sandbox */}
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden min-h-[480px] flex flex-col justify-between relative">
          {/* Game Sandbox Top Bar */}
          <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-900">
                Pertanyaan {currentQIndex + 1} / {questions.length}
              </span>
              <div className="w-28 bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full transition-all duration-300"
                  style={{ width: `${((currentQIndex + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                Skor: {score}
              </span>
              <button
                onClick={handleRestart}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
                title="Mulai Ulang"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Special Header Mode Indicators */}
          {selectedVariantMethod === 'hand_gesture_recognition' && (
            <div className="bg-emerald-50 p-2.5 border-b border-emerald-100 flex items-center justify-between text-xs text-emerald-900 font-medium px-4">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-emerald-600" />
                <span>MediaPipe Gesture Tracking: Siaga Mendeteksi Tangan (Arahkan atau Sentuh Langsung)</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold">
                Camera Live
              </span>
            </div>
          )}

          {selectedVariantMethod === 'audio_instruction' && (
            <div className="bg-amber-50 p-2.5 border-b border-amber-100 flex items-center justify-between text-xs text-amber-900 px-4 font-medium">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-amber-600 animate-pulse" />
                <span>Mode Panduan Suara Aktif (Instruksi dibacakan otomatis)</span>
              </div>
              <button
                onClick={() => speakText(activeQuestion?.audio_instruction || activeQuestion?.question_text)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-[11px] font-semibold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Ulangi Suara</span>
              </button>
            </div>
          )}

          {/* Completion Screen */}
          {isCompleted ? (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center shadow-xs">
                <Trophy className="w-8 h-8" />
              </div>

              <div>
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Sesi Preview Selesai
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-2">Luar Biasa!</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm">
                  Anda berhasil menyelesaikan seluruh pertanyaan pada variasi akses <strong>{config.label || selectedVariantMethod}</strong>.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-6 text-xs font-semibold">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Jawaban Benar</p>
                  <p className="text-lg font-bold text-emerald-600">{score} / {questions.length}</p>
                </div>
                <div className="w-px h-8 bg-slate-200"></div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Akurasi</p>
                  <p className="text-lg font-bold text-blue-600">
                    {Math.round((score / questions.length) * 100)}%
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={handleRestart}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Mainkan Lagi</span>
                </button>
                {onAssign && (
                  <button
                    onClick={() => onAssign(game)}
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Tugaskan ke Siswa</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Active Question Sandbox Area */
            <div className="flex-1 p-6 flex flex-col justify-between space-y-5">
              {/* Question Stimulus Area */}
              <div className="text-center space-y-2 max-w-xl mx-auto">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  {activeQuestion?.question_text}
                </h3>

                {activeQuestion?.question_image && (
                  <div className="py-2 flex justify-center">
                    {activeQuestion.question_image.startsWith('http') ? (
                      <img
                        src={activeQuestion.question_image}
                        alt="Question Stimulus"
                        className="max-h-36 rounded-xl border border-slate-200 shadow-xs object-contain"
                      />
                    ) : (
                      <span className="text-4xl select-none p-3 rounded-xl bg-slate-50 border border-slate-200 shadow-xs inline-block">
                        {activeQuestion.question_image}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Answer Options Rendered via Variant Configuration */}
              <div
                className={`w-full transition-all ${
                  selectedVariantMethod === 'one_hand_interaction'
                    ? 'max-w-md mx-auto pt-4 flex flex-col items-end space-y-2.5'
                    : selectedVariantMethod === 'large_button_touch'
                    ? 'max-w-lg mx-auto space-y-3'
                    : 'max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5'
                }`}
              >
                {activeQuestion?.options?.map((opt, oIdx) => {
                  const isSelected = selectedOptionIndex === oIdx;
                  const showResult = hasAnswered;
                  const isCorrect = opt.is_correct;

                  let btnMinHeight = 'min-h-[48px]';
                  if (selectedVariantMethod === 'large_button_touch') btnMinHeight = 'min-h-[80px] text-base font-bold';
                  if (selectedVariantMethod === 'hand_gesture_recognition') btnMinHeight = 'min-h-[72px]';
                  if (selectedVariantMethod === 'one_hand_interaction') btnMinHeight = 'min-h-[58px] w-full max-w-[320px]';

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(oIdx, opt)}
                      className={`w-full p-3.5 rounded-xl border transition-all flex items-center justify-between text-left relative overflow-hidden select-none cursor-pointer ${btnMinHeight} ${
                        showResult && isCorrect
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold'
                          : showResult && isSelected && !isCorrect
                          ? 'border-red-400 bg-red-50 text-red-900 font-bold'
                          : 'border-slate-200 bg-white hover:border-blue-600 hover:bg-slate-50 text-slate-800 font-semibold shadow-xs'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-600 shrink-0">
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span className="leading-snug">{opt.option_text}</span>
                      </div>

                      {showResult && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {showResult && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback Alert & Next Button */}
              {hasAnswered && (
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in">
                  <div className="flex items-center gap-2 text-xs">
                    {activeQuestion?.options?.[selectedOptionIndex]?.is_correct ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-semibold text-emerald-800">
                          {activeQuestion?.feedback_correct || 'Bagus sekali! Jawabanmu tepat.'}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                        <span className="font-semibold text-red-800">
                          {activeQuestion?.feedback_incorrect || 'Yuk coba lagi, kamu pasti bisa!'}
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all self-end sm:self-auto cursor-pointer"
                  >
                    <span>{currentQIndex + 1 < questions.length ? 'Pertanyaan Selanjutnya' : 'Lihat Hasil Akhir'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Sandbox Footer: Ergo Spec Bar */}
          <div className="bg-slate-50 p-2.5 px-4 border-t border-slate-200 flex flex-wrap items-center justify-between text-[11px] text-slate-500">
            <span>
              Konfigurasi Aktif: <strong className="text-slate-900">{config.label || selectedVariantMethod}</strong> ({config.target_touch_area_px || 52}px target)
            </span>
            <span className="text-slate-400 italic">
              {config.instructions || 'Sentuh tombol jawaban untuk mencoba permainan.'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
