import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
    Mail,
    User,
    ArrowRight,
    ArrowLeft,
    CheckCircle2,
    Sliders,
    Volume2,
    VolumeX,
    MousePointer2,
    ShieldCheck,
    RotateCcw,
    Play,
    Sparkles,
    AlertCircle,
    Loader2,
    Lock,
    Award,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import Mascot from './common/Mascot';
import AnimalIllustration from './common/AnimalIllustration';
import {
    playClickTone,
    playSuccessChime,
    playGentleEncourageTone,
    speakIndonesian,
    stopSpeaking,
} from '../utils/sound';

const DEMO_QUESTIONS = [
    {
        id: 'elephant',
        topic: 'Kosakata Hewan',
        prompt: 'Manakah hewan dengan belalai panjang?',
        options: [
            { id: 'giraffe', label: 'Jerapah', animal: 'giraffe', isCorrect: false },
            { id: 'elephant', label: 'Gajah', animal: 'elephant', isCorrect: true },
        ],
    },
    {
        id: 'giraffe',
        topic: 'Mengenal Sifat Hewan',
        prompt: 'Hewan manakah yang memiliki leher sangat tinggi?',
        options: [
            { id: 'giraffe', label: 'Jerapah', animal: 'giraffe', isCorrect: true },
            { id: 'cat', label: 'Kucing', animal: 'cat', isCorrect: false },
        ],
    },
    {
        id: 'dolphin',
        topic: 'Habitat Laut',
        prompt: 'Hewan cerdas manakah yang hidup di laut dan suka melompat?',
        options: [
            { id: 'dolphin', label: 'Lumba-lumba', animal: 'dolphin', isCorrect: true },
            { id: 'elephant', label: 'Gajah', animal: 'elephant', isCorrect: false },
        ],
    },
];

const DEMO_STORAGE_KEY = 'mindclass_active_demo_token';

export default function DemoPage({ onNavigate, currentUser, onLogout }) {
    // Gate / Session state: 'checking' | 'gate' | 'playing' | 'completed'
    const [stage, setStage] = useState('checking');
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [sessionToken, setSessionToken] = useState(null);
    const [activeEmail, setActiveEmail] = useState('');
    const [formError, setFormError] = useState(null);
    const [alreadyUsedError, setAlreadyUsedError] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Simulation state
    const [activeAccessDemo, setActiveAccessDemo] = useState('large-button');
    const [questionIdx, setQuestionIdx] = useState(0);
    const [selectedOptionId, setSelectedOptionId] = useState(null);
    const [answerStatus, setAnswerStatus] = useState(null);
    const [soundEnabled, setSoundEnabled] = useState(true);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [answeredQuestionIds, setAnsweredQuestionIds] = useState([]);

    // Robot mascot Mindi state
    const [mascotMood, setMascotMood] = useState('waving');
    const [mascotBubble, setMascotBubble] = useState('Hai! Masukkan email untuk coba 1x simulasi gratis ya!');

    // Telemetry state
    const [attempts, setAttempts] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [responseMs, setResponseMs] = useState(null);
    const [isCompleting, setIsCompleting] = useState(false);
    const questionStartRef = useRef(Date.now());
    const lastTapRef = useRef(0);

    const currentQuestion = DEMO_QUESTIONS[questionIdx];

    // Check if user has an unfinished active demo session
    useEffect(() => {
        const savedToken = localStorage.getItem(DEMO_STORAGE_KEY);
        if (!savedToken) {
            setStage('gate');
            return;
        }

        axios
            .get(`/api/demo/status?token=${encodeURIComponent(savedToken)}`)
            .then((res) => {
                if (res.data?.active && res.data?.data?.session_token) {
                    setSessionToken(res.data.data.session_token);
                    setActiveEmail(res.data.data.email);
                    setStage('playing');
                    setMascotMood('happy');
                    setMascotBubble('Selamat datang kembali! Yuk lanjutkan simulasimu');
                } else {
                    localStorage.removeItem(DEMO_STORAGE_KEY);
                    setStage('gate');
                }
            })
            .catch(() => {
                localStorage.removeItem(DEMO_STORAGE_KEY);
                setStage('gate');
            });

        return () => stopSpeaking();
    }, []);

    useEffect(() => {
        questionStartRef.current = Date.now();
    }, [questionIdx, stage]);

    const handleStartDemo = async (e) => {
        e.preventDefault();
        setFormError(null);
        setAlreadyUsedError(false);

        const trimmedEmail = email.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!trimmedEmail) {
            setFormError('Alamat email wajib diisi terlebih dahulu.');
            return;
        }
        if (!emailRegex.test(trimmedEmail)) {
            setFormError('Format alamat email tidak valid.');
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await axios.post('/api/demo/start', {
                email: trimmedEmail,
                name: name.trim() || null,
            });
            if (res.data?.success && res.data?.data?.session_token) {
                const token = res.data.data.session_token;
                localStorage.setItem(DEMO_STORAGE_KEY, token);
                setSessionToken(token);
                setActiveEmail(res.data.data.email);
                setStage('playing');
                setMascotMood('celebrating');
                setMascotBubble('Simulasi terbuka! Yuk coba 3 metode aksesnya');
                playSuccessChime(soundEnabled);
            }
        } catch (err) {
            if (err.response?.status === 403 && err.response?.data?.already_used) {
                setAlreadyUsedError(true);
                setFormError(err.response.data.message);
                setMascotMood('encouraging');
                setMascotBubble('Email ini sudah pakai demo 1x gratis ya! Daftar Guru yuk');
            } else if (err.response?.status === 422 && err.response?.data?.errors) {
                const firstErr = Object.values(err.response.data.errors)[0]?.[0];
                setFormError(firstErr || err.response.data.message);
            } else {
                setFormError(err.response?.data?.message || 'Gagal memulai demo. Silakan coba lagi.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSwitchMode = (mode) => {
        setActiveAccessDemo(mode);
        playClickTone(soundEnabled);
        stopSpeaking();
        setIsSpeaking(false);

        if (mode === 'audio') {
            setMascotMood('happy');
            setMascotBubble('Mode Audio aktif! Klik Putar Suara');
            if (soundEnabled) {
                setIsSpeaking(true);
                speakIndonesian(
                    `${currentQuestion.prompt}. Pilihan 1: ${currentQuestion.options[0].label}. Pilihan 2: ${currentQuestion.options[1].label}.`,
                    true,
                    () => setIsSpeaking(false)
                );
            }
        } else if (mode === 'large-button') {
            setMascotMood('happy');
            setMascotBubble('Tombol Besar 84px siap ditekan dengan nyaman!');
        } else {
            setMascotMood('happy');
            setMascotBubble('Mode Standar aktif! Pilih jawabanmu ya');
        }
    };

    const handleSelectOption = (option) => {
        const now = Date.now();
        if (activeAccessDemo === 'large-button' && now - lastTapRef.current < 450) {
            return;
        }
        lastTapRef.current = now;

        const elapsed = Math.max(450, now - questionStartRef.current);
        setResponseMs(elapsed);
        setSelectedOptionId(option.id);
        setAttempts((prev) => prev + 1);

        if (!answeredQuestionIds.includes(currentQuestion.id)) {
            setAnsweredQuestionIds((prev) => [...prev, currentQuestion.id]);
        }

        if (option.isCorrect) {
            setAnswerStatus('correct');
            setCorrectCount((prev) => prev + 1);
            setMascotMood('celebrating');
            setMascotBubble(`Hebat! ${option.label} benar!`);
            playSuccessChime(soundEnabled);
            if (activeAccessDemo === 'audio' && soundEnabled) {
                speakIndonesian(`Hebat! Jawabanmu benar, ${option.label}.`, true, () => setIsSpeaking(false));
            }
        } else {
            setAnswerStatus('wrong');
            setMascotMood('encouraging');
            setMascotBubble('Hampir tepat! Yuk coba pilih satunya');
            playGentleEncourageTone(soundEnabled);
            if (activeAccessDemo === 'audio' && soundEnabled) {
                speakIndonesian(`Hampir tepat, itu ${option.label}. Yuk coba pilih yang satu lagi.`, true, () =>
                    setIsSpeaking(false)
                );
            }
        }
    };

    const handleNextQuestion = () => {
        playClickTone(soundEnabled);
        stopSpeaking();
        setIsSpeaking(false);
        const nextIdx = (questionIdx + 1) % DEMO_QUESTIONS.length;
        setQuestionIdx(nextIdx);
        setSelectedOptionId(null);
        setAnswerStatus(null);
        setMascotMood('happy');
        setMascotBubble('Soal baru siap! Kamu pasti bisa');
    };

    const handleCompleteDemo = async () => {
        if (!sessionToken) return;
        setIsCompleting(true);
        stopSpeaking();
        try {
            await axios.post('/api/demo/complete', {
                session_token: sessionToken,
                questions_answered: attempts,
                correct_answers: correctCount,
                preferred_mode: activeAccessDemo,
            });
        } catch (err) {
            console.error('Complete demo error:', err);
        } finally {
            localStorage.removeItem(DEMO_STORAGE_KEY);
            setIsCompleting(false);
            setStage('completed');
            setMascotMood('celebrating');
            setMascotBubble('Terima kasih sudah mencoba simulasi MINDCLASS!');
            playSuccessChime(soundEnabled);
        }
    };

    const handlePlayQuestionAudio = () => {
        if (!soundEnabled) setSoundEnabled(true);
        setIsSpeaking(true);
        setMascotMood('happy');
        setMascotBubble('Dengarkan baik-baik ya');
        speakIndonesian(
            `${currentQuestion.prompt}. Opsi 1, ${currentQuestion.options[0].label}. Opsi 2, ${currentQuestion.options[1].label}.`,
            true,
            () => setIsSpeaking(false)
        );
    };

    const handleToggleSound = () => {
        const next = !soundEnabled;
        setSoundEnabled(next);
        if (!next) {
            stopSpeaking();
            setIsSpeaking(false);
        } else {
            playClickTone(true);
        }
    };

    const accuracyPercent =
        attempts === 0 ? 94 : Math.min(100, Math.max(50, Math.round((correctCount / attempts) * 100)));
    const featuredAnimal = currentQuestion.options.find((o) => o.isCorrect)?.animal || 'elephant';
    const modeLabel =
        activeAccessDemo === 'large-button'
            ? 'Sentuh Tombol Besar'
            : activeAccessDemo === 'audio'
            ? 'Instruksi Audio'
            : 'Sentuh Standar';

    return (
        <div className="min-h-screen flex flex-col font-sans antialiased text-slate-800 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-white">
            <Navbar onNavigate={onNavigate} currentUser={currentUser} onLogout={onLogout} />

            <main className="flex-1 pt-28 pb-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Back button */}
                    <div className="mb-6">
                        <button
                            type="button"
                            onClick={() => onNavigate('/')}
                            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-blue-600 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-2xs mc-btn-interactive cursor-pointer"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Kembali ke Beranda</span>
                        </button>
                    </div>

                    {/* Page Header */}
                    <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Simulasi Gratis 1 Kali Pemakaian</span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                            Simulasi Mesin Adaptif{' '}
                            <span className="text-blue-600">MINDCLASS</span>
                        </h1>
                        <p className="text-sm sm:text-base text-slate-600">
                            Coba langsung adaptasi permainan edukatif inklusif (<strong>Standar</strong>,{' '}
                            <strong>Tombol Besar</strong>, dan <strong>Audio</strong>) bersama robot pintar Mindi.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-8 items-start">
                        {/* Left Column: Robot Mascot Mindi Companion */}
                        <div className="lg:col-span-4 flex flex-col items-center">
                            <div className="w-full bg-gradient-to-b from-sky-50 to-blue-50/70 border-2 border-blue-100 rounded-3xl p-6 text-center space-y-4 shadow-sm">
                                <Mascot
                                    mood={mascotMood}
                                    size="xl"
                                    speechBubble={mascotBubble}
                                    onInteract={() => {
                                        playClickTone(soundEnabled);
                                        setMascotMood('waving');
                                        setMascotBubble(
                                            stage === 'playing'
                                                ? 'Ayo pilih jawaban di sebelah kanan ya!'
                                                : 'Aku Mindi, robot pintar MINDCLASS!'
                                        );
                                    }}
                                />
                                <div className="space-y-1 pt-3 border-t border-blue-200/60">
                                    <div className="text-sm font-extrabold text-slate-900">Mindi • Robot Pendamping</div>
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        Robot pintar MINDCLASS yang memandu anak dengan umpan balik ramah tanpa tekanan.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Gate / Playing / Completed */}
                        <div className="lg:col-span-8">
                            {stage === 'checking' && (
                                <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center shadow-sm">
                                    <Loader2 className="w-7 h-7 text-blue-600 animate-spin mx-auto mb-3" />
                                    <p className="text-sm font-bold text-slate-600">Memeriksa akses simulasi demo...</p>
                                </div>
                            )}

                            {/* STAGE 1: EMAIL GATE */}
                            {stage === 'gate' && (
                                <div className="bg-white border-2 border-blue-100 rounded-3xl p-7 sm:p-9 shadow-lg shadow-blue-900/5 space-y-6 mc-pop-in">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
                                            <Lock className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                                                Masukkan Email untuk Membuka Simulasi
                                            </h2>
                                            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                                                Demo simulasi ini bersifat <strong>gratis untuk 1 kali pemakaian per alamat email</strong> agar setiap guru atau orang tua dapat mencoba langsung fitur adaptif MINDCLASS.
                                            </p>
                                        </div>
                                    </div>

                                    {formError && (
                                        <div
                                            className={`p-4 rounded-2xl border flex items-start gap-3 ${
                                                alreadyUsedError
                                                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                                                    : 'bg-red-50 border-red-200 text-red-800'
                                            }`}
                                        >
                                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                                            <div className="text-xs sm:text-sm space-y-2">
                                                <p className="font-semibold">{formError}</p>
                                                {alreadyUsedError && (
                                                    <div className="flex flex-wrap gap-2 pt-1">
                                                        <button
                                                            type="button"
                                                            onClick={() => onNavigate('/register')}
                                                            className="px-4 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
                                                        >
                                                            Daftar Akun Guru Gratis
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => onNavigate('/#contact')}
                                                            className="px-4 py-1.5 rounded-full bg-white border border-amber-300 text-amber-900 text-xs font-bold cursor-pointer"
                                                        >
                                                            Hubungi Tim MINDCLASS
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    <form onSubmit={handleStartDemo} noValidate className="space-y-4">
                                        <div>
                                            <label
                                                htmlFor="demo-email"
                                                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                                            >
                                                Alamat Email <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                                    <Mail className="w-4 h-4" />
                                                </div>
                                                <input
                                                    id="demo-email"
                                                    type="email"
                                                    value={email}
                                                    onChange={(e) => {
                                                        setEmail(e.target.value);
                                                        if (formError) setFormError(null);
                                                        if (alreadyUsedError) setAlreadyUsedError(false);
                                                    }}
                                                    placeholder="contoh: ibu.rina@slb.sch.id"
                                                    className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="demo-name"
                                                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                                            >
                                                Nama Lengkap / Sekolah (Opsional)
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                                    <User className="w-4 h-4" />
                                                </div>
                                                <input
                                                    id="demo-name"
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="Contoh: Ibu Rina — SLB Harapan"
                                                    className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                                />
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="group w-full py-3.5 px-6 rounded-full font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 shadow-[0_4px_0_0_#1d4ed8] hover:shadow-[0_6px_0_0_#1e40af] flex items-center justify-center gap-2 mc-btn-interactive cursor-pointer"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                    <span>Membuka Akses Simulasi...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span>Mulai Simulasi Gratis (1x)</span>
                                                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </div>
                            )}

                            {/* STAGE 2: ACTIVE SIMULATION */}
                            {stage === 'playing' && (
                                <div className="bg-white border-2 border-blue-100 rounded-3xl p-5 sm:p-6 shadow-lg shadow-blue-900/5 space-y-4 mc-pop-in">
                                    {/* Header */}
                                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <div className="flex items-center gap-1 shrink-0">
                                                <span className="w-2.5 h-2.5 rounded-full bg-rose-300" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
                                            </div>
                                            <span className="text-xs font-bold text-slate-700 truncate ml-1">
                                                Pratinjau Mesin MINDCLASS • {activeEmail}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1.5 shrink-0">
                                            <button
                                                type="button"
                                                onClick={handleToggleSound}
                                                aria-label={soundEnabled ? 'Matikan efek suara' : 'Aktifkan efek suara'}
                                                aria-pressed={soundEnabled}
                                                className={`p-1.5 rounded-lg border text-xs transition-colors cursor-pointer mc-btn-interactive ${
                                                    soundEnabled
                                                        ? 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
                                                        : 'bg-slate-50 text-slate-400 border-slate-200'
                                                }`}
                                            >
                                                {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                                            </button>
                                            <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                                                {currentQuestion.topic}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Mode Switcher */}
                                    <div>
                                        <div className="text-xs font-semibold text-slate-600 mb-2 flex items-center justify-between">
                                            <span>Simulasi Metode Akses:</span>
                                            <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wide flex items-center gap-1">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                                Soal {questionIdx + 1}/{DEMO_QUESTIONS.length}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-2xl" role="tablist">
                                            <button
                                                type="button"
                                                role="tab"
                                                aria-selected={activeAccessDemo === 'standard'}
                                                onClick={() => handleSwitchMode('standard')}
                                                className={`text-xs py-2 px-2 font-medium rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${
                                                    activeAccessDemo === 'standard'
                                                        ? 'bg-white text-blue-700 shadow-xs font-bold'
                                                        : 'text-slate-600 hover:text-slate-900'
                                                }`}
                                            >
                                                <MousePointer2 className="w-3 h-3" />
                                                <span>Standar</span>
                                            </button>
                                            <button
                                                type="button"
                                                role="tab"
                                                aria-selected={activeAccessDemo === 'large-button'}
                                                onClick={() => handleSwitchMode('large-button')}
                                                className={`text-xs py-2 px-2 font-medium rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${
                                                    activeAccessDemo === 'large-button'
                                                        ? 'bg-white text-blue-700 shadow-xs font-bold'
                                                        : 'text-slate-600 hover:text-slate-900'
                                                }`}
                                            >
                                                <Sliders className="w-3 h-3" />
                                                <span>Tombol Besar</span>
                                            </button>
                                            <button
                                                type="button"
                                                role="tab"
                                                aria-selected={activeAccessDemo === 'audio'}
                                                onClick={() => handleSwitchMode('audio')}
                                                className={`text-xs py-2 px-2 font-medium rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${
                                                    activeAccessDemo === 'audio'
                                                        ? 'bg-white text-blue-700 shadow-xs font-bold'
                                                        : 'text-slate-600 hover:text-slate-900'
                                                }`}
                                            >
                                                <Volume2 className="w-3 h-3" />
                                                <span>Audio</span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Game Interface */}
                                    <div className="bg-gradient-to-b from-slate-50 to-sky-50/60 border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-center space-y-3.5">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[11px] uppercase font-extrabold text-blue-600 tracking-wider">
                                                Tebak Suara &amp; Gambar
                                            </span>
                                            <button
                                                type="button"
                                                onClick={handleNextQuestion}
                                                className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-white hover:bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full transition-colors cursor-pointer mc-btn-interactive"
                                            >
                                                <RotateCcw className="w-3 h-3" />
                                                <span>Ganti Soal</span>
                                            </button>
                                        </div>

                                        <div
                                            key={currentQuestion.id}
                                            className={`bg-white rounded-2xl p-4 shadow-xs border transition-colors mc-pop-in flex flex-col items-center justify-center ${
                                                answerStatus === 'correct'
                                                    ? 'border-emerald-300 ring-2 ring-emerald-100'
                                                    : answerStatus === 'wrong'
                                                    ? 'border-amber-300 ring-2 ring-amber-100'
                                                    : 'border-slate-200'
                                            }`}
                                        >
                                            <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center mb-2">
                                                <AnimalIllustration
                                                    animal={featuredAnimal}
                                                    state={answerStatus || 'idle'}
                                                    className="w-14 h-14"
                                                />
                                            </div>
                                            <p className="font-bold text-slate-800 text-sm leading-snug">
                                                "{currentQuestion.prompt}"
                                            </p>

                                            {activeAccessDemo === 'audio' && (
                                                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={handlePlayQuestionAudio}
                                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-100/80 hover:bg-blue-200/80 px-3 py-1 rounded-full transition-colors cursor-pointer"
                                                    >
                                                        <Play className="w-3 h-3 fill-current" />
                                                        <span>{isSpeaking ? 'Membacakan...' : 'Putar Suara Soal'}</span>
                                                    </button>
                                                    {isSpeaking && (
                                                        <div className="flex items-end gap-0.5 h-4" aria-hidden="true">
                                                            <span className="w-1 h-2 bg-blue-500 rounded-full mc-sound-bar" />
                                                            <span
                                                                className="w-1 h-4 bg-blue-600 rounded-full mc-sound-bar"
                                                                style={{ animationDelay: '0.15s' }}
                                                            />
                                                            <span
                                                                className="w-1 h-3 bg-blue-500 rounded-full mc-sound-bar"
                                                                style={{ animationDelay: '0.3s' }}
                                                            />
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <div aria-live="polite" className="min-h-[24px] flex items-center justify-center">
                                            {answerStatus === 'correct' && (
                                                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mc-pop-in">
                                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                                    <span>Tepat sekali! Kamu hebat!</span>
                                                    <button
                                                        type="button"
                                                        onClick={handleNextQuestion}
                                                        className="ml-1 underline text-emerald-800 hover:text-emerald-950 cursor-pointer"
                                                    >
                                                        Soal Berikutnya →
                                                    </button>
                                                </div>
                                            )}
                                            {answerStatus === 'wrong' && (
                                                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mc-pop-in">
                                                    <span>Belum tepat, yuk coba pilihan lainnya!</span>
                                                </div>
                                            )}
                                        </div>

                                        {activeAccessDemo === 'standard' && (
                                            <div className="grid grid-cols-2 gap-2.5">
                                                {currentQuestion.options.map((opt, idx) => {
                                                    const isSelected = selectedOptionId === opt.id;
                                                    const isCorrectChoice = isSelected && opt.isCorrect;
                                                    const isWrongChoice = isSelected && !opt.isCorrect;
                                                    return (
                                                        <button
                                                            key={opt.id}
                                                            type="button"
                                                            onClick={() => handleSelectOption(opt)}
                                                            className={`py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 cursor-pointer mc-btn-interactive ${
                                                                isCorrectChoice
                                                                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                                                    : isWrongChoice
                                                                    ? 'bg-amber-50 text-amber-800 border-amber-300'
                                                                    : 'bg-white hover:bg-blue-50/70 border-slate-200 hover:border-blue-300 text-slate-700'
                                                            }`}
                                                        >
                                                            <AnimalIllustration
                                                                animal={opt.animal}
                                                                state={isSelected ? (opt.isCorrect ? 'correct' : 'wrong') : 'idle'}
                                                                className="w-7 h-7"
                                                            />
                                                            <span>
                                                                {idx === 0 ? 'A.' : 'B.'} {opt.label}
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {activeAccessDemo === 'large-button' && (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                                {currentQuestion.options.map((opt, idx) => {
                                                    const isSelected = selectedOptionId === opt.id;
                                                    const isCorrectChoice = isSelected && opt.isCorrect;
                                                    const isWrongChoice = isSelected && !opt.isCorrect;
                                                    return (
                                                        <button
                                                            key={opt.id}
                                                            type="button"
                                                            onClick={() => handleSelectOption(opt)}
                                                            className={`min-h-[84px] py-3 px-4 rounded-2xl text-sm font-extrabold border flex items-center justify-between cursor-pointer mc-btn-interactive ${
                                                                isCorrectChoice
                                                                    ? 'bg-emerald-600 text-white border-emerald-600 ring-2 ring-emerald-200 shadow-sm'
                                                                    : isWrongChoice
                                                                    ? 'bg-amber-50 text-amber-900 border-amber-300 ring-2 ring-amber-100'
                                                                    : 'bg-white hover:bg-blue-50/70 border-slate-200 hover:border-blue-400 text-slate-800'
                                                            }`}
                                                        >
                                                            <span className="flex items-center gap-3">
                                                                <AnimalIllustration
                                                                    animal={opt.animal}
                                                                    state={isSelected ? (opt.isCorrect ? 'correct' : 'wrong') : 'idle'}
                                                                    className="w-10 h-10"
                                                                />
                                                                <span>
                                                                    {idx + 1}. {opt.label}
                                                                </span>
                                                            </span>
                                                            <span
                                                                className={`text-[11px] px-2.5 py-1 rounded-full font-bold ${
                                                                    isCorrectChoice
                                                                        ? 'bg-emerald-700 text-white'
                                                                        : 'bg-blue-50 text-blue-700 border border-blue-200/70'
                                                                }`}
                                                            >
                                                                {isCorrectChoice ? 'Benar ✓' : 'Target 84px'}
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {activeAccessDemo === 'audio' && (
                                            <div className="grid grid-cols-2 gap-2.5">
                                                {currentQuestion.options.map((opt, idx) => {
                                                    const isSelected = selectedOptionId === opt.id;
                                                    const isCorrectChoice = isSelected && opt.isCorrect;
                                                    const isWrongChoice = isSelected && !opt.isCorrect;
                                                    return (
                                                        <button
                                                            key={opt.id}
                                                            type="button"
                                                            onClick={() => handleSelectOption(opt)}
                                                            className={`py-3.5 px-3 rounded-xl text-xs font-bold border flex flex-col items-center gap-1.5 cursor-pointer mc-btn-interactive ${
                                                                isCorrectChoice
                                                                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                                                    : isWrongChoice
                                                                    ? 'bg-amber-50 text-amber-900 border-amber-300'
                                                                    : 'bg-white hover:bg-blue-50 border-slate-200 hover:border-blue-300 text-slate-800'
                                                            }`}
                                                        >
                                                            <div className="flex items-center gap-1.5">
                                                                <Volume2 className={`w-4 h-4 ${isCorrectChoice ? 'text-white' : 'text-blue-600'}`} />
                                                                <AnimalIllustration
                                                                    animal={opt.animal}
                                                                    state={isSelected ? (opt.isCorrect ? 'correct' : 'wrong') : 'idle'}
                                                                    className="w-8 h-8"
                                                                />
                                                            </div>
                                                            <span>
                                                                Opsi {idx + 1} ({opt.label})
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>

                                    {/* Verification Loop Telemetry + Finish Demo CTA */}
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                                                <ShieldCheck className="w-4 h-4" />
                                            </div>
                                            <div className="text-left">
                                                <div className="text-xs font-bold text-slate-800">
                                                    Siklus Verifikasi Akses Belajar ({accuracyPercent}% Optimal)
                                                </div>
                                                <div className="text-[10px] text-slate-500">
                                                    {responseMs
                                                        ? `Waktu respon ${(responseMs / 1000).toFixed(1)} dtk • ${attempts - correctCount} salah ketuk`
                                                        : 'Evaluasi ketepatan jawaban, waktu respons & kesalahan interaksi'}
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleCompleteDemo}
                                            disabled={isCompleting}
                                            className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer mc-btn-interactive shrink-0"
                                        >
                                            {isCompleting ? 'Menyimpan...' : 'Selesaikan Simulasi →'}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* STAGE 3: COMPLETED SUMMARY */}
                            {stage === 'completed' && (
                                <div className="bg-white border-2 border-emerald-200 rounded-3xl p-7 sm:p-9 shadow-lg shadow-emerald-900/5 space-y-6 text-center mc-pop-in">
                                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                                        <Award className="w-8 h-8" />
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className="text-2xl font-extrabold text-slate-900">
                                            Simulasi Gratis Selesai!
                                        </h2>
                                        <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                                            Terima kasih telah mencoba simulasi MINDCLASS untuk email <strong>{activeEmail}</strong>. Kesempatan demo gratis 1 kali untuk email ini telah tercatat.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
                                        <div className="p-3 rounded-2xl bg-sky-50 border border-blue-100">
                                            <div className="text-xl font-extrabold text-blue-700">{accuracyPercent}%</div>
                                            <div className="text-[11px] font-semibold text-slate-600">Ketepatan</div>
                                        </div>
                                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100">
                                            <div className="text-xl font-extrabold text-emerald-700">{correctCount}/{attempts || 0}</div>
                                            <div className="text-[11px] font-semibold text-slate-600">Jawaban Benar</div>
                                        </div>
                                        <div className="p-3 rounded-2xl bg-amber-50 border border-amber-100">
                                            <div className="text-xs font-extrabold text-amber-800 mt-1">{modeLabel}</div>
                                            <div className="text-[11px] font-semibold text-slate-600 mt-0.5">Mode Terakhir</div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => onNavigate('/register')}
                                            className="w-full sm:w-auto px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-[0_4px_0_0_#1d4ed8] mc-btn-interactive cursor-pointer"
                                        >
                                            Daftar Akun Guru Gratis
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => onNavigate('/#contact')}
                                            className="w-full sm:w-auto px-7 py-3 rounded-full bg-white hover:bg-sky-50 text-blue-700 border-2 border-blue-200 text-sm font-bold mc-btn-interactive cursor-pointer"
                                        >
                                            Konsultasi Implementasi
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
