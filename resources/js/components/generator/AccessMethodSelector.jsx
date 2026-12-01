import React from 'react';
import {
  MousePointerClick,
  Maximize2,
  Hand,
  Camera,
  Volume2,
} from 'lucide-react';

export default function AccessMethodSelector({ selectedMethods, onToggleMethod, onSelectAllMethods }) {
  const methods = [
    {
      key: 'standard_touch',
      name: '1. Standard Touch',
      tagline: 'Tombol Standar',
      desc: 'Target sentuh standar (52px) dengan tata letak simetris.',
      icon: MousePointerClick,
    },
    {
      key: 'large_button_touch',
      name: '2. Large Button Touch',
      tagline: 'Tombol Besar (Anti-Tremor)',
      desc: 'Target besar (84px), spasi lebar, jeda sentuh 600ms.',
      icon: Maximize2,
    },
    {
      key: 'one_hand_interaction',
      name: '3. One-Hand Interaction',
      tagline: 'Jangkauan Satu Tangan',
      desc: 'Posisi kontrol di area bawah jangkauan jempol dominan.',
      icon: Hand,
    },
    {
      key: 'hand_gesture_recognition',
      name: '4. Hand Gesture Recognition',
      tagline: 'Deteksi Gerakan MediaPipe',
      desc: 'Deteksi gestur tangan kamera dengan tombol cadangan.',
      icon: Camera,
    },
    {
      key: 'audio_instruction',
      name: '5. Audio Instruction',
      tagline: 'Panduan Suara TTS',
      desc: 'Instruksi suara otomatis bahasa Indonesia + tombol ulang.',
      icon: Volume2,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Pilih Variasi Akses Pembelajaran (Adaptive Generation)
          </h3>
          <p className="text-xs text-slate-500">
            Satu materi akan otomatis menghasilkan variasi game dengan konfigurasi ergonomis yang berbeda.
          </p>
        </div>

        <button
          type="button"
          onClick={onSelectAllMethods}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 py-1 px-3 rounded-lg border border-blue-200 bg-blue-50/50 self-start sm:self-auto cursor-pointer"
        >
          {selectedMethods.length === 5 ? 'Reset Pilihan' : 'Pilih Semua (5 Variasi)'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {methods.map((m) => {
          const Icon = m.icon;
          const isSelected = selectedMethods.includes(m.key);

          return (
            <div
              key={m.key}
              onClick={() => onToggleMethod(m.key)}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/30 ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600 border border-blue-100'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                    isSelected ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {isSelected ? 'Aktif' : 'Nonaktif'}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900">{m.name}</h4>
                <p className="text-[11px] font-medium text-blue-600 mb-1">{m.tagline}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{m.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
