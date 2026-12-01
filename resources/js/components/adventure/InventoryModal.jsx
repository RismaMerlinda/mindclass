import React from 'react';
import { X, Award } from 'lucide-react';

export default function InventoryModal({
    isOpen,
    onClose,
    adventureProfile,
    accessMethod,
}) {
    if (!isOpen) return null;

    const badges = adventureProfile?.badges || [];
    const inventory = adventureProfile?.inventory || [];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5">
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center text-xl shadow-xs">
                            🎒
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900">
                                Tas Petualang &amp; Lencana Prestasi
                            </h2>
                            <p className="text-xs text-slate-500">Koleksi item petualangan dan lencana kehormatan yang telah kamu raih</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                        aria-label="Tutup modal"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Section Lencana Prestasi */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                            <Award className="w-4 h-4 text-blue-600" />
                            Lencana Prestasi ({badges.length} Terbuka)
                        </span>
                        <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                            ⭐ {adventureProfile?.total_stars || 0} Bintang
                        </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {badges.map((b, i) => (
                            <div
                                key={b.id || i}
                                className="p-3 rounded-xl border border-slate-200 bg-white flex items-center gap-3 shadow-xs"
                            >
                                <span className="text-2xl p-1.5 rounded-lg bg-blue-50 border border-blue-100 shadow-xs">{b.icon || '🏅'}</span>
                                <div className="min-w-0">
                                    <h4 className="text-xs font-bold text-slate-900 truncate">{b.name}</h4>
                                    <p className="text-[11px] text-slate-500 leading-snug">{b.description}</p>
                                    <span className="text-[10px] text-blue-600 font-semibold">{b.earned_at ? `Diraih: ${b.earned_at}` : 'Prestasi Belajar'}</span>
                                </div>
                            </div>
                        ))}

                        {badges.length === 0 && (
                            <div className="col-span-2 text-center p-6 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-xs text-slate-500">
                                Belum ada lencana yang terbuka. Selesaikan misi pembelajaran untuk meraih lencana pertamamu!
                            </div>
                        )}
                    </div>
                </div>

                {/* Section Koleksi Item Petualangan */}
                <div className="space-y-3 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                            <span>🧭</span>
                            Item Koleksi ({inventory.length} Item)
                        </span>
                        <span className="text-xs font-semibold text-amber-900 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                            🪙 {adventureProfile?.total_coins || 0} Koin
                        </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {inventory.map((item, idx) => (
                            <div
                                key={item.id || idx}
                                className="p-3 rounded-xl border border-slate-200 bg-white text-center space-y-1 shadow-xs"
                            >
                                <span className="text-3xl block">{item.icon || '📦'}</span>
                                <h4 className="text-xs font-bold text-slate-900 truncate">{item.name}</h4>
                                <span className="text-[10px] text-slate-500 block">{item.type || 'Koleksi'}</span>
                            </div>
                        ))}

                        {inventory.length === 0 && (
                            <div className="col-span-4 text-center p-6 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-xs text-slate-500">
                                Tas petualanganmu masih kosong. Kumpulkan koin dan selesaikan tantangan untuk mendapatkan item baru!
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Button */}
                <div className="pt-2 border-t border-slate-200 flex justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
                    >
                        Tutup Tas
                    </button>
                </div>
            </div>
        </div>
    );
}
