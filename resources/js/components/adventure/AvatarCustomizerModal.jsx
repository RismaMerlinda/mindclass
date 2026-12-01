import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import axios from 'axios';

export default function AvatarCustomizerModal({
    isOpen,
    onClose,
    currentProfile,
    onProfileUpdated,
    accessMethod,
}) {
    if (!isOpen) return null;

    const [selectedAvatar, setSelectedAvatar] = useState(currentProfile?.avatar_id || 'explorer_leo');
    const [selectedCompanion, setSelectedCompanion] = useState(currentProfile?.preferred_companion || 'kiko_fox');
    const [avatarName, setAvatarName] = useState(currentProfile?.avatar_name || 'Leo si Petualang');
    const [isSaving, setIsSaving] = useState(false);

    const avatars = [
        {
            id: 'explorer_leo',
            name: 'Leo si Petualang',
            icon: '🦁',
            badge: 'Penuh Keberanian',
            desc: 'Sahabat yang selalu ceria dan siap menjelajahi pulau baru.',
        },
        {
            id: 'explorer_mia',
            name: 'Mia si Penjelajah',
            icon: '🦊',
            badge: 'Cerdas & Teliti',
            desc: 'Penyayang alam dengan teropong bintang yang tajam.',
        },
        {
            id: 'robo_buddy',
            name: 'Bobi si Robot Inklusif',
            icon: '🤖',
            badge: 'Adaptif & Canggih',
            desc: 'Robot sahabat yang memiliki roda penjelajah adaptif segala medan.',
        },
        {
            id: 'panda_pal',
            name: 'Pandi si Sahabat Santai',
            icon: '🐼',
            badge: 'Tenang & Tekun',
            desc: 'Belajar dengan santai, penuh kehangatan, dan tidak mudah menyerah.',
        },
    ];

    const companions = [
        {
            id: 'kiko_fox',
            name: 'Kiko si Rubah',
            icon: '🦊',
            role: 'Pemandu Petualangan & Dialog',
        },
        {
            id: 'pipit_bird',
            name: 'Pipit si Burung Ceria',
            icon: '🐦',
            role: 'Pengingat Waktu Belajar Nyaman',
        },
        {
            id: 'lumos_firefly',
            name: 'Lumos si Kunang-kunang',
            icon: '✨',
            role: 'Penerang Jalur Tantangan',
        },
    ];

    const handleSave = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const res = await axios.put('/api/student/adventure/profile', {
                avatar_id: selectedAvatar,
                preferred_companion: selectedCompanion,
                avatar_name: avatarName,
            });
            if (res.data && res.data.success) {
                if (onProfileUpdated) onProfileUpdated(res.data.data);
                onClose();
            }
        } catch (err) {
            console.error('Error saving adventure profile:', err);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5">
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <div className="flex items-center gap-2.5">
                        <span className="text-2xl p-1.5 bg-blue-50 rounded-xl border border-blue-100">🎨</span>
                        <div>
                            <h2 className="text-base font-bold text-slate-900">
                                Kustomisasi Avatar &amp; Sahabat Petualang
                            </h2>
                            <p className="text-xs text-slate-500">Pilih karakter dan sahabat yang menemanimu menjelajah</p>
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

                <form onSubmit={handleSave} className="space-y-5">
                    {/* Input Nama Panggilan Avatar */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Nama Panggilan Karakter Petualangmu:
                        </label>
                        <input
                            type="text"
                            value={avatarName}
                            onChange={(e) => setAvatarName(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                            placeholder="Contoh: Leo si Penjelajah Hebat"
                            required
                        />
                    </div>

                    {/* Pilihan Avatar */}
                    <div className="space-y-2">
                        <label className="block text-xs font-semibold text-slate-700">
                            Pilih Karakter Pemain:
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {avatars.map((av) => {
                                const isSelected = selectedAvatar === av.id;
                                return (
                                    <div
                                        key={av.id}
                                        onClick={() => setSelectedAvatar(av.id)}
                                        className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                                            isSelected
                                                ? 'border-blue-600 bg-blue-50/40 ring-1 ring-blue-600'
                                                : 'border-slate-200 bg-white hover:bg-slate-50'
                                        }`}
                                    >
                                        <span className="text-3xl p-1.5 bg-blue-50 rounded-xl border border-blue-100 shrink-0">{av.icon}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-xs font-bold text-slate-900">{av.name}</h4>
                                                {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                                            </div>
                                            <span className="text-[10px] font-semibold text-blue-600">{av.badge}</span>
                                            <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{av.desc}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Pilihan Pendamping / Companion */}
                    <div className="space-y-2">
                        <label className="block text-xs font-semibold text-slate-700">
                            Pilih Sahabat Pendamping (NPC Companion):
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {companions.map((comp) => {
                                const isSelected = selectedCompanion === comp.id;
                                return (
                                    <div
                                        key={comp.id}
                                        onClick={() => setSelectedCompanion(comp.id)}
                                        className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 ${
                                            isSelected
                                                ? 'border-blue-600 bg-blue-50/40 ring-1 ring-blue-600'
                                                : 'border-slate-200 bg-white hover:bg-slate-50'
                                        }`}
                                    >
                                        <span className="text-2xl shrink-0">{comp.icon}</span>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-xs font-bold text-slate-900 truncate">{comp.name}</h4>
                                            <p className="text-[10px] text-slate-500 leading-tight">{comp.role}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2.5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs disabled:bg-blue-400 transition-all cursor-pointer"
                        >
                            {isSaving ? 'Menyimpan...' : 'Simpan Karakter'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
