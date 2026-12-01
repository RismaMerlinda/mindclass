import React from 'react';
import {
    Sparkles,
    Star,
    Award,
    Volume2,
    Lock,
    Play,
    CheckCircle2,
    User,
    LogOut,
} from 'lucide-react';

export default function WorldMapView({
    adventureProfile,
    worldZones,
    missions,
    studentInfo,
    onStartMission,
    onOpenAvatarCustomizer,
    onOpenInventory,
    onNavigate,
    onLogout,
    accessMethod,
    onAccessMethodChange,
}) {
    const isLarge = accessMethod === 'large_button_touch';

    const playWelcomeSpeech = () => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const text = `Halo ${studentInfo?.name || 'Petualang Hebat'}! Selamat datang di MINDCLASS Adventure World. Pilih misi petualangan atau jelajahi pulau kesukaanmu!`;
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'id-ID';
            utterance.rate = 0.9;
            window.speechSynthesis.speak(utterance);
        }
    };

    return (
        <div className="space-y-6">
            {/* Top Bar: Profile, Level, Stars, Coins & Actions */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Avatar & Player Info */}
                <div className="flex items-center gap-3.5">
                    <button
                        type="button"
                        onClick={onOpenAvatarCustomizer}
                        className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl shadow-xs relative group cursor-pointer hover:bg-blue-700 transition-colors"
                        title="Klik untuk mengganti avatar"
                    >
                        <span>{adventureProfile?.avatar_id === 'robo_buddy' ? '🤖' : adventureProfile?.avatar_id === 'explorer_mia' ? '🦊' : adventureProfile?.avatar_id === 'panda_pal' ? '🐼' : '🦁'}</span>
                        <div className="absolute -bottom-1 -right-1 bg-amber-400 text-amber-950 text-[10px] font-bold px-1.5 py-0.2 rounded-full border-2 border-white shadow-xs">
                            Lv.{adventureProfile?.current_level || 1}
                        </div>
                    </button>

                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-base sm:text-lg font-bold text-slate-900">
                                {studentInfo?.name || 'Petualang Cilik'}
                            </h2>
                            <span className="text-[10px] font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
                                {adventureProfile?.avatar_name || 'Leo si Petualang'}
                            </span>
                        </div>
                        <p className="text-xs text-slate-500 font-medium">
                            {studentInfo?.school_name || 'Sekolah Inklusi'} &bull; {studentInfo?.class_grade || 'Kelas Inklusif'}
                        </p>
                    </div>
                </div>

                {/* Stars, Coins & Action Buttons */}
                <div className="flex items-center flex-wrap gap-2">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-bold text-xs">
                        <span>🪙</span>
                        <span>{adventureProfile?.total_coins || 0} Koin</span>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 font-bold text-xs">
                        <Star className="w-3.5 h-3.5 fill-blue-600 text-blue-600" />
                        <span>{adventureProfile?.total_stars || 0} Bintang</span>
                    </div>

                    <button
                        type="button"
                        onClick={onOpenInventory}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                        title="Buka Tas Koleksi & Lencana"
                    >
                        <span>🎒</span>
                        <span className="hidden sm:inline">Tas Petualang</span>
                    </button>

                    <button
                        type="button"
                        onClick={onOpenAvatarCustomizer}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                        title="Kustomisasi Karakter"
                    >
                        <span>🎨</span>
                        <span className="hidden sm:inline">Karakter</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => onNavigate('/profile')}
                        className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                        title="Profil Akun"
                    >
                        <User className="w-4 h-4" />
                    </button>

                    <button
                        type="button"
                        onClick={onLogout}
                        className="p-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center transition-colors cursor-pointer"
                        title="Keluar"
                    >
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Companion Greeting Banner in Modern Blue */}
            <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-5 sm:p-6 text-white shadow-xs border border-slate-800 flex flex-col sm:flex-row items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-blue-600/30 border border-blue-400/40 text-white flex items-center justify-center text-4xl shrink-0 shadow-xs">
                    🦊
                </div>

                <div className="flex-1 space-y-1.5 text-center sm:text-left">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-xs font-semibold text-blue-200 border border-blue-400/30">
                        <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                        <span>Kiko si Rubah Cerdik &bull; Pemandu Petualangan</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold">
                        "Selamat datang di MINDCLASS Adventure World, {studentInfo?.name || 'Petualang'}!"
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-xl leading-relaxed">
                        Gurumu telah menyiapkan misi edukatif seru di bawah ini. Selesaikan setiap tantangan untuk mengumpulkan bintang, koin, dan membuka pulau-pulau baru!
                    </p>
                </div>

                <button
                    type="button"
                    onClick={playWelcomeSpeech}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold border border-blue-500 transition-all shrink-0 cursor-pointer shadow-xs"
                >
                    <Volume2 className="w-4 h-4" />
                    <span>Dengarkan Kiko</span>
                </button>
            </div>

            {/* SECTION 1: Active Missions */}
            <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm shadow-xs">
                            🎯
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900">
                                Misi Petualangan Aktif
                            </h3>
                            <p className="text-xs text-slate-500">Materi yang disiapkan khusus oleh gurumu</p>
                        </div>
                    </div>

                    <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                        {missions.length} Misi Tersedia
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {missions.map((mission) => {
                        const isCompleted = mission.status === 'completed';

                        return (
                            <div
                                key={mission.assignment_id}
                                className={`rounded-2xl border p-5 transition-all space-y-3.5 bg-white shadow-xs ${
                                    isCompleted
                                        ? 'border-emerald-200 bg-emerald-50/10'
                                        : 'border-slate-200 hover:border-blue-300'
                                }`}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl shadow-xs">
                                            🏝️
                                        </div>
                                        <div>
                                            <span className="text-[10px] font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md border border-blue-100">
                                                {mission.subject} &bull; {mission.topic}
                                            </span>
                                            <h4 className="text-sm font-bold text-slate-900 mt-1">
                                                {mission.title}
                                            </h4>
                                        </div>
                                    </div>

                                    {isCompleted ? (
                                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                                            <CheckCircle2 className="w-3.5 h-3.5" /> Selesai ({mission.score}%)
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                                            Siap Dimainkan
                                        </span>
                                    )}
                                </div>

                                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                    {mission.learning_objective || mission.description}
                                </p>

                                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                                    <span>Tantangan: {mission.questions_count} Tahap</span>
                                    <span>Mode: {mission.access_label}</span>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => onStartMission(mission.assignment_id)}
                                    className={`w-full py-2.5 rounded-xl text-white font-semibold text-xs shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                        isCompleted
                                            ? 'bg-slate-700 hover:bg-slate-800'
                                            : 'bg-blue-600 hover:bg-blue-700'
                                    } ${isLarge ? 'min-h-[64px] text-base font-bold' : ''}`}
                                >
                                    <Play className="w-4 h-4 fill-white" />
                                    <span>{isCompleted ? 'Mainkan Ulang Misi 🔄' : 'Mulai Petualangan Sekarang! 🚀'}</span>
                                </button>
                            </div>
                        );
                    })}

                    {missions.length === 0 && (
                        <div className="col-span-2 text-center p-8 bg-white rounded-2xl border border-dashed border-slate-200 space-y-2">
                            <span className="text-3xl">🏝️</span>
                            <h4 className="text-sm font-bold text-slate-800">Belum Ada Misi Baru dari Guru</h4>
                            <p className="text-xs text-slate-500 max-w-sm mx-auto">
                                Mintalah gurumu untuk menugaskan permainan adaptif melalui Teacher Dashboard.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* SECTION 2: Explorable World Map & The 5 Themed Islands */}
            <div className="space-y-3.5 pt-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm shadow-xs">
                            🗺️
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900">
                                Peta Pulau MINDCLASS World
                            </h3>
                            <p className="text-xs text-slate-500">Jelajahi 5 pulau dengan tema dan penjaga unik</p>
                        </div>
                    </div>

                    <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                        5 Pulau Tematik
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {worldZones.map((zone) => {
                        const isUnlocked = zone.is_unlocked;

                        return (
                            <div
                                key={zone.id}
                                className={`rounded-2xl border p-4 transition-all space-y-3 relative overflow-hidden flex flex-col justify-between ${
                                    isUnlocked
                                        ? 'border-slate-200 bg-white hover:border-blue-300 shadow-xs'
                                        : 'border-slate-200 bg-slate-50/70 opacity-60'
                                }`}
                            >
                                <div className="space-y-2.5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-3xl p-1.5 rounded-xl bg-blue-50 border border-blue-100 shadow-xs">
                                            {zone.icon}
                                        </span>

                                        {isUnlocked ? (
                                            <span className="text-[10px] font-semibold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">
                                                Terbuka ✓
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full">
                                                <Lock className="w-3 h-3" /> Terkunci
                                            </span>
                                        )}
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900">{zone.name}</h4>
                                        <span className="text-[11px] font-semibold text-blue-600 block">{zone.subtitle}</span>
                                        <p className="text-xs text-slate-500 mt-0.5 leading-snug">{zone.description}</p>
                                    </div>
                                </div>

                                <div className="pt-2.5 border-t border-slate-100 space-y-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-lg">{zone.guardian.avatar}</span>
                                        <div className="text-[11px]">
                                            <span className="font-semibold text-slate-800 block">{zone.guardian.name}</span>
                                            <span className="text-slate-400">{zone.guardian.role}</span>
                                        </div>
                                    </div>

                                    {isUnlocked ? (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (missions.length > 0) {
                                                    onStartMission(missions[0].assignment_id);
                                                } else {
                                                    alert(`Selamat datang di ${zone.name}! Selesaikan misi dari gurumu untuk menjelajahi pulau ini.`);
                                                }
                                            }}
                                            className={`w-full py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition-colors cursor-pointer ${
                                                isLarge ? 'min-h-[56px] text-sm font-bold' : ''
                                            }`}
                                        >
                                            Eksplorasi Pulau 🏝️
                                        </button>
                                    ) : (
                                        <div className="text-center py-1.5 bg-slate-100 rounded-lg text-[11px] font-semibold text-slate-500">
                                            Kumpulkan bintang untuk membuka
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
