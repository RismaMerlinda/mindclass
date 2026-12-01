import React, { useState, useEffect, useRef } from 'react';
import {
    ArrowLeft,
    Volume2,
    VolumeX,
    Star,
    Sparkles,
    CheckCircle2,
    XCircle,
    ChevronRight,
} from 'lucide-react';
import axios from 'axios';
import MissionCompleteModal from './MissionCompleteModal';

export default function AdventureGameplay({
    assignmentId,
    onBackToMap,
    currentUser,
    initialAccessMethod = 'standard_touch',
}) {
    const [loading, setLoading] = useState(true);
    const [gameData, setGameData] = useState(null);
    const [currentStageIdx, setCurrentStageIdx] = useState(0);
    const [selectedOptionId, setSelectedOptionId] = useState(null);
    const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [score, setScore] = useState(0);
    const [coinsEarned, setCoinsEarned] = useState(0);
    const [starsEarned, setStarsEarned] = useState(0);

    const [accessMethod, setAccessMethod] = useState(initialAccessMethod);
    const [audioEnabled, setAudioEnabled] = useState(true);
    const [assistanceNeeded, setAssistanceNeeded] = useState(false);

    const [sessionLogs, setSessionLogs] = useState([]);
    const [interactionErrors, setInteractionErrors] = useState(0);
    const [stageStartTime, setStageStartTime] = useState(Date.now());
    const [totalStartTime] = useState(Date.now());
    const [isSavingSession, setIsSavingSession] = useState(false);
    const [sessionResult, setSessionResult] = useState(null);
    const [showCompleteModal, setShowCompleteModal] = useState(false);

    const lastTapTimeRef = useRef(0);

    const fetchMissionData = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`/api/student/adventure/game/${assignmentId}`);
            if (res.data && res.data.success) {
                setGameData(res.data);
                if (res.data.active_variant?.access_method) {
                    setAccessMethod(res.data.active_variant.access_method);
                }
            }
        } catch (err) {
            console.error('Error fetching mission game:', err);
        } finally {
            setLoading(false);
            setStageStartTime(Date.now());
        }
    };

    useEffect(() => {
        fetchMissionData();
    }, [assignmentId]);

    const challenges = gameData?.challenges || [];
    const currentChallenge = challenges[currentStageIdx] || null;

    const speakPrompt = (textToSpeak) => {
        if (!audioEnabled || !('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const text = textToSpeak || currentChallenge?.audio_prompt || currentChallenge?.question_text;
        if (!text) return;

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'id-ID';
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    };

    useEffect(() => {
        if (currentChallenge) {
            setSelectedOptionId(null);
            setIsAnswerSubmitted(false);
            setIsCorrect(false);
            setStageStartTime(Date.now());
            speakPrompt(`${currentChallenge.stage_instruction}. ${currentChallenge.question_text}`);
        }
    }, [currentStageIdx, currentChallenge?.question_id]);

    const handleSelectOption = (option) => {
        if (isAnswerSubmitted) return;

        const now = Date.now();
        const debounceMs = accessMethod === 'large_button_touch' ? 600 : 250;
        if (now - lastTapTimeRef.current < debounceMs) {
            setInteractionErrors((prev) => prev + 1);
            return;
        }
        lastTapTimeRef.current = now;

        setSelectedOptionId(option.id);
        const correct = Boolean(option.is_correct);
        setIsCorrect(correct);
        setIsAnswerSubmitted(true);

        const responseTime = Math.max(500, now - stageStartTime);

        if (correct) {
            setScore((prev) => prev + (currentChallenge.points || 10));
            setCoinsEarned((prev) => prev + 25);
            speakPrompt('Hebat sekali! Jawabanmu tepat dan petualangan kita berlanjut!');
        } else {
            speakPrompt('Tidak apa-apa, kamu hebat sudah mencoba! Mari kita pelajari bersama.');
        }

        const logItem = {
            learning_question_id: currentChallenge.question_id,
            mission_type: currentChallenge.mission_type,
            question_prompt: currentChallenge.question_text,
            student_answer: option.option_text,
            correct_answer: currentChallenge.options?.find((o) => o.is_correct)?.option_text || '',
            is_correct: correct,
            response_time_ms: responseTime,
            interaction_errors_count: interactionErrors,
            assistance_needed: assistanceNeeded,
            access_method_used: accessMethod,
        };

        setSessionLogs((prev) => [...prev, logItem]);
    };

    const handleNextStage = () => {
        if (currentStageIdx + 1 < challenges.length) {
            setCurrentStageIdx((prev) => prev + 1);
        } else {
            finalizeMission();
        }
    };

    const finalizeMission = async () => {
        setIsSavingSession(true);
        const totalDuration = Math.round((Date.now() - totalStartTime) / 1000);
        const correctCount = sessionLogs.filter((l) => l.is_correct).length + (isCorrect ? 1 : 0);
        const totalCount = challenges.length || 1;
        const accuracy = Math.round((correctCount / totalCount) * 100);
        const calculatedStars = accuracy >= 80 ? 3 : accuracy >= 50 ? 2 : 1;
        setStarsEarned(calculatedStars);

        const payload = {
            duration_seconds: totalDuration,
            accuracy_score: accuracy,
            stars_earned: calculatedStars,
            coins_earned: coinsEarned + calculatedStars * 20,
            interaction_errors_total: interactionErrors,
            assistance_count: assistanceNeeded ? 1 : 0,
            access_method_used: accessMethod,
            mission_type: currentChallenge?.mission_type || 'adventure_quest',
            session_details: {
                zone: gameData?.material?.topic || 'Dunia Petualangan',
                total_stages: challenges.length,
            },
            logs: sessionLogs,
        };

        try {
            const res = await axios.post(`/api/student/adventure/game/${assignmentId}/session`, payload);
            if (res.data && res.data.success) {
                setSessionResult(res.data.data);
                setShowCompleteModal(true);
            }
        } catch (err) {
            console.error('Error saving game session:', err);
            setShowCompleteModal(true);
        } finally {
            setIsSavingSession(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl shadow-xs">
                    🧭
                </div>
                <h3 className="text-sm font-bold text-slate-800">Mempersiapkan Petualangan...</h3>
            </div>
        );
    }

    if (!currentChallenge) {
        return (
            <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center space-y-3">
                <span className="text-4xl">🏝️</span>
                <h3 className="text-lg font-bold text-slate-900">Misi Belum Memiliki Tantangan</h3>
                <p className="text-xs text-slate-500">Materi pembelajaran ini belum memiliki butir tantangan aktif dari guru.</p>
                <button
                    type="button"
                    onClick={onBackToMap}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold cursor-pointer"
                >
                    Kembali ke Peta
                </button>
            </div>
        );
    }

    const isLarge = accessMethod === 'large_button_touch';
    const isOneHand = accessMethod === 'one_hand_interaction';

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans select-none pb-12">
            {/* Top Navigation & Status Bar */}
            <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-4 shadow-xs">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onBackToMap}
                        className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                        title="Kembali ke Peta"
                        aria-label="Kembali ke Peta"
                    >
                        <ArrowLeft className="w-4 h-4" />
                    </button>
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
                                {gameData?.material?.topic || 'Petualangan Inklusif'}
                            </span>
                            <span className="text-xs font-medium text-slate-500 hidden sm:inline">
                                &bull; {gameData?.game?.title}
                            </span>
                        </div>
                        <h1 className="text-xs sm:text-sm font-bold text-slate-900 truncate max-w-xs sm:max-w-md">
                            {currentChallenge.stage_title}
                        </h1>
                    </div>
                </div>

                {/* Score, Coins, & Accessibility Quick Bar */}
                <div className="flex items-center gap-2 sm:gap-2.5">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
                        <span>🪙</span>
                        <span>{coinsEarned}</span>
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-blue-600 text-blue-600" />
                        <span>{score} Poin</span>
                    </div>

                    <select
                        value={accessMethod}
                        onChange={(e) => setAccessMethod(e.target.value)}
                        className="text-xs font-semibold px-2 py-1 rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none hidden md:block"
                        aria-label="Mode Aksesibilitas"
                    >
                        <option value="standard_touch">Standard Touch (52px)</option>
                        <option value="large_button_touch">Tombol Besar (88px+)</option>
                        <option value="one_hand_interaction">Satu Tangan (Bawah)</option>
                        <option value="audio_instruction">Instruksi Suara</option>
                        <option value="hand_gesture_recognition">Kamera Gesture</option>
                    </select>

                    <button
                        type="button"
                        onClick={() => {
                            const next = !audioEnabled;
                            setAudioEnabled(next);
                            if (next) speakPrompt();
                        }}
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                            audioEnabled
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-400'
                        }`}
                        title="Bicara / Narasi Suara"
                        aria-label="Toggle Narasi Suara"
                    >
                        {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    </button>
                </div>
            </header>

            {/* Stages Visual Progression */}
            <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-4">
                <div className="flex items-center justify-between gap-1.5 bg-white p-2 rounded-xl border border-slate-200 shadow-xs">
                    {challenges.map((c, idx) => {
                        const isDone = idx < currentStageIdx;
                        const isCurrent = idx === currentStageIdx;
                        return (
                            <div key={idx} className="flex-1 flex items-center gap-1.5">
                                <div
                                    className={`h-2 flex-1 rounded-full transition-all ${
                                        isDone
                                            ? 'bg-emerald-500'
                                            : isCurrent
                                            ? 'bg-blue-600 animate-pulse'
                                            : 'bg-slate-100'
                                    }`}
                                />
                                {idx === challenges.length - 1 && (
                                    <span className="text-xs">👑</span>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Main Adventure Screen */}
            <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-4 space-y-4">
                {/* Scene Card */}
                <div className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200 shadow-xs relative overflow-hidden">
                    {/* NPC Companion Dialogue Banner */}
                    <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100 relative z-10">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center text-2xl shrink-0">
                            🦊
                        </div>
                        <div className="flex-1 bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-0.5">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-900">
                                    Kiko si Rubah Sahabat
                                </span>
                                <button
                                    type="button"
                                    onClick={() => speakPrompt()}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-semibold transition-colors cursor-pointer"
                                >
                                    <Volume2 className="w-3 h-3" />
                                    <span>Ulangi Suara</span>
                                </button>
                            </div>
                            <p className="text-xs text-slate-700 font-medium leading-relaxed">
                                "{currentChallenge.stage_instruction}"
                            </p>
                        </div>
                    </div>

                    {/* Quest Question Prompt Card */}
                    <div className="pt-4 text-center space-y-2 relative z-10">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold border border-blue-100">
                            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                            <span>Tantangan Tahap {currentStageIdx + 1} dari {challenges.length}</span>
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-slate-900 max-w-xl mx-auto leading-snug">
                            {currentChallenge.question_text}
                        </h2>
                    </div>
                </div>

                {/* Gesture Camera HUD Simulation (If Hand Gesture Recognition Active) */}
                {accessMethod === 'hand_gesture_recognition' && (
                    <div className="p-3.5 rounded-xl bg-slate-900 text-white flex items-center justify-between gap-3 shadow-xs border border-slate-800">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-sm">
                                📹
                            </div>
                            <div>
                                <h4 className="text-xs font-bold">Mode Gesture Kamera Aktif</h4>
                                <p className="text-[11px] text-slate-300">Arahkan tangan ke layar. Bertahan 1.2 detik (Dwell Hover) untuk memilih.</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setAccessMethod('large_button_touch')}
                            className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-semibold cursor-pointer"
                        >
                            Ganti Mode Sentuh
                        </button>
                    </div>
                )}

                {/* Interactive Challenges / Options Grid */}
                <div className="space-y-3.5">
                    <div
                        className={`grid gap-3 ${
                            isOneHand
                                ? 'grid-cols-1 pt-4 max-w-md mx-auto'
                                : 'grid-cols-1 sm:grid-cols-2'
                        }`}
                    >
                        {currentChallenge.options?.map((option, idx) => {
                            const isSelected = selectedOptionId === option.id;
                            const isCorrectOption = Boolean(option.is_correct);

                            let cardStyle = 'border-slate-200 bg-white hover:border-blue-600 hover:bg-slate-50 text-slate-800';
                            if (isAnswerSubmitted) {
                                if (isCorrectOption) {
                                    cardStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200';
                                } else if (isSelected && !isCorrectOption) {
                                    cardStyle = 'border-red-400 bg-red-50 text-red-900';
                                } else {
                                    cardStyle = 'border-slate-200 bg-slate-50 opacity-60 text-slate-500';
                                }
                            }

                            // Height and spacing based on accessibility mode (at least 88px in large mode)
                            const buttonMinHeight = isLarge ? 'min-h-[88px]' : 'min-h-[60px]';
                            const optionLetters = ['A', 'B', 'C', 'D'];

                            return (
                                <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => handleSelectOption(option)}
                                    disabled={isAnswerSubmitted}
                                    className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3 relative cursor-pointer shadow-xs ${buttonMinHeight} ${cardStyle}`}
                                >
                                    {/* Option Letter Badge */}
                                    <div
                                        className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                                            isAnswerSubmitted && isCorrectOption
                                                ? 'bg-emerald-600 text-white'
                                                : isAnswerSubmitted && isSelected && !isCorrectOption
                                                ? 'bg-red-500 text-white'
                                                : 'bg-slate-100 text-slate-700'
                                        }`}
                                    >
                                        {optionLetters[idx] || (idx + 1)}
                                    </div>

                                    {/* Option Text */}
                                    <div className="flex-1 space-y-0.5">
                                        <span className={`font-semibold text-slate-900 ${isLarge ? 'text-base font-bold' : 'text-xs'}`}>
                                            {option.option_text}
                                        </span>
                                    </div>

                                    {/* Feedback Icon */}
                                    {isAnswerSubmitted && isCorrectOption && (
                                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                                    )}
                                    {isAnswerSubmitted && isSelected && !isCorrectOption && (
                                        <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Instant Encouraging Feedback Banner */}
                    {isAnswerSubmitted && (
                        <div
                            className={`p-4 rounded-xl border flex items-center justify-between gap-3 animate-in fade-in shadow-xs ${
                                isCorrect
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                                    : 'bg-amber-50 border-amber-200 text-amber-900'
                            }`}
                        >
                            <div className="flex items-center gap-2.5">
                                <span className="text-2xl">{isCorrect ? '🌟' : '💡'}</span>
                                <div>
                                    <h4 className="text-xs font-bold">
                                        {isCorrect ? 'Luar Biasa! Jawabanmu Benar!' : 'Tetap Semangat, Petualang!'}
                                    </h4>
                                    <p className="text-[11px] font-medium text-slate-600">
                                        {isCorrect
                                            ? 'Kamu membuka jalan ke tahap berikutnya dan mendapatkan koin bintang!'
                                            : 'Kunci jawaban yang tepat sudah ditunjukkan di atas. Kamu siap untuk tahap selanjutnya!'}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleNextStage}
                                disabled={isSavingSession}
                                className={`px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs flex items-center gap-1.5 shrink-0 transition-transform cursor-pointer ${
                                    isLarge ? 'min-h-[58px] text-sm font-bold px-6' : ''
                                }`}
                            >
                                <span>{currentStageIdx + 1 < challenges.length ? 'Tahap Selanjutnya' : 'Selesaikan Misi!'}</span>
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            </main>

            {/* Mission Complete Modal */}
            <MissionCompleteModal
                isOpen={showCompleteModal}
                resultData={sessionResult}
                onBackToMap={onBackToMap}
                companion={{ icon: '🦊', name: 'Kiko si Rubah' }}
                accessMethod={accessMethod}
            />
        </div>
    );
}
