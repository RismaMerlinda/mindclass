import React from 'react';
import {
  Hash,
  Image as ImageIcon,
  CheckSquare,
  Sparkles,
  FolderTree,
  Check
} from 'lucide-react';

export default function GameTemplateSelector({ selectedTemplate, onSelectTemplate }) {
  const templates = [
    {
      type: 'multiple_choice',
      name: 'Multiple Choice',
      tagline: 'Pilihan Ganda Adaptif',
      description: 'Siswa memilih satu jawaban yang benar dari beberapa pilihan interaktif yang dapat disesuaikan ukurannya.',
      example: 'Pertanyaan: "Berapa jumlah apel pada gambar?" (Pilihan: 2, 3, 4)',
      icon: CheckSquare,
    },
    {
      type: 'number_matching',
      name: 'Number Matching',
      tagline: 'Mencocokkan Angka & Jumlah',
      description: 'Siswa mencocokkan simbol angka dengan jumlah objek/gambar atau konsep bilangan yang tepat.',
      example: 'Cocokkan angka 3 dengan kartu 🍎🍎🍎',
      icon: Hash,
    },
    {
      type: 'image_matching',
      name: 'Image Matching',
      tagline: 'Mencocokkan Gambar Identik',
      description: 'Siswa mencocokkan gambar stimulus dengan gambar yang identik atau pasangan konsep yang sesuai.',
      example: 'Cocokkan gambar hewan dengan bayangannya',
      icon: ImageIcon,
    },
    {
      type: 'number_recognition',
      name: 'Number Recognition',
      tagline: 'Pengenalan Angka & Suara',
      description: 'Siswa mengenali angka yang diinstruksikan melalui suara atau visual terfokus.',
      example: 'Instruksi suara: "Pilih angka lima"',
      icon: Sparkles,
    },
    {
      type: 'object_sorting',
      name: 'Object Sorting',
      tagline: 'Pengelompokan Kategori',
      description: 'Siswa mengelompokkan berbagai objek ke dalam kategori atau keranjang yang tepat.',
      example: 'Kelompokkan benda ke kategori "Buah" dan "Hewan"',
      icon: FolderTree,
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-bold text-slate-900">Pilih Template Permainan Edukatif</h3>
        <p className="text-xs text-slate-500">
          MINDCLASS menyediakan 5 mekanisme permainan yang dirancang khusus untuk pembelajaran anak dengan Cerebral Palsy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {templates.map((tpl) => {
          const Icon = tpl.icon;
          const isSelected = selectedTemplate === tpl.type;

          return (
            <div
              key={tpl.type}
              onClick={() => onSelectTemplate(tpl.type)}
              className={`rounded-2xl p-4 border transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-xs ${
                isSelected
                  ? 'border-blue-600 ring-1 ring-blue-600 bg-blue-50/20'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600 border border-blue-100'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  <span className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                    isSelected
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'border-slate-300 bg-white'
                  }`}>
                    {isSelected && <Check className="w-3 h-3" />}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 mb-0.5">{tpl.name}</h4>
                <p className="text-[11px] font-medium text-blue-600 mb-2">{tpl.tagline}</p>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">{tpl.description}</p>
              </div>

              <div className="pt-2.5 border-t border-slate-100 text-[10px] text-slate-500">
                <span className="font-semibold text-slate-700">Contoh: </span>
                <span>{tpl.example}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
