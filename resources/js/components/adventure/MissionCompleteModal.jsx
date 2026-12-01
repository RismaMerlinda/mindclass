import React, { useEffect } from 'react';
import { ArrowRight, Volume2 } from 'lucide-react';

export default function MissionCompleteModal({
    isOpen,
    resultData,
    onBackToMap,
    companion,
    accessMethod,
}) {
    if (!isOpen || !resultData) return null;

    const stars = resultData.stars_earned || 3;
    const coins = resultData.coins_earned || 50;
    const isLarge = accessMethod === 'large_button_touch';

    const playCheerSpeech = () => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const text = `Luar biasa! Kamu berhasil menyelesaikan misi petualangan dengan ${stars} bintang dan ${coins} koin bintang!`;
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'id-ID';
            utterance.rate = 0.9;
            window.speechSynthesis.speak(utterance);
        }
    };

    useEffect(() => {
        playCheerSpeech();
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6 text-center space-y-5 relative overflow-hidden">
                <div className="relative inline-flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center text-3xl shadow-xs">
                        🎉
                    </div>
                    <span className="mt-2 text-[10px] font-semibold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        Misi Berhasil Diselesaikan!
                    </span>
                </div>

                <div className="space-y-1">
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                        Hebat Sekali, Petualang Cilik!
                    </h2>
                    <p className="text-xs text-slate-600 max-w-sm mx-auto">
                        Tantangan materi telah kamu taklukkan dengan penuh semangat dan ketekunan.
                    </p>
                </div>

                {/* Rewards Grid */}
                <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center">
                        <span className="text-xl block">🪙</span>
                        <span className="text-base font-bold text-amber-900">+{coins} Koin</span>
                        <p className="text-[10px] text-amber-700">Hadiah Petualangan</p>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-center">
                        <span className="text-xl block">⭐</span>
                        <span className="text-base font-bold text-blue-900">+{stars} Bintang</span>
                        <p className="text-[10px] text-blue-700">Peringkat Misi</p>
                    </div>
                </div>

                {/* Back to map button */}
                <div className="pt-2">
                    <button
                        type="button"
                        onClick={onBackToMap}
                        className={`w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            isLarge ? 'min-h-[58px] text-sm font-bold' : ''
                        }`}
                    >
                        <span>Kembali ke Peta Petualangan</span>
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
