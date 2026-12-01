import React, { useState } from 'react';
import axios from 'axios';
import {
  MousePointerClick,
  Maximize2,
  Hand,
  Camera,
  Volume2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Info,
  Save,
} from 'lucide-react';

export default function AccessPreferencesCard({ studentId, studentName, initialPreferences, onSaved }) {
  const [prefs, setPrefs] = useState({
    standard_touch: initialPreferences?.standard_touch ?? true,
    large_button_touch: initialPreferences?.large_button_touch ?? false,
    one_hand_interaction: initialPreferences?.one_hand_interaction ?? false,
    hand_gesture_recognition: initialPreferences?.hand_gesture_recognition ?? false,
    audio_instruction: initialPreferences?.audio_instruction ?? false,
    primary_access_method: initialPreferences?.primary_access_method || 'standard_touch',
  });

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const toggleMethod = (key) => {
    setPrefs((prev) => {
      const nextVal = !prev[key];
      const updated = { ...prev, [key]: nextVal };
      if (!nextVal && prev.primary_access_method === key) {
        updated.primary_access_method = 'standard_touch';
      }
      return updated;
    });
  };

  const setPrimary = (key) => {
    setPrefs((prev) => ({
      ...prev,
      [key]: true,
      primary_access_method: key,
    }));
  };

  const handleSave = async (e) => {
    if (e) e.preventDefault();
    setSaving(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const res = await axios.put(`/api/teacher/students/${studentId}/access-preferences`, prefs);
      if (res.data && res.data.success) {
        setSuccessMsg(`Preferensi akses belajar siswa ${studentName || ''} berhasil disimpan ke database.`);
        if (onSaved) onSaved(res.data.data);
        setTimeout(() => setSuccessMsg(null), 3500);
      }
    } catch (err) {
      console.error('Save access preferences error:', err);
      setErrorMsg(err.response?.data?.message || 'Gagal menyimpan preferensi akses belajar.');
    } finally {
      setSaving(false);
    }
  };

  const methods = [
    {
      key: 'standard_touch',
      name: '1. Standard Touch',
      tagline: 'Ukuran Standar & Sederhana',
      description: 'Interaksi menggunakan tombol sentuh dengan ukuran standar. Cocok sebagai pilihan interaksi dasar jika siswa dapat menggunakannya dengan nyaman.',
      icon: MousePointerClick,
      cardBorder: prefs.standard_touch ? 'border-blue-600 ring-1 ring-blue-600' : 'border-slate-200',
      specs: ['Target sentuh standar (48x48 px)', 'Tata letak simetris sederhana', 'Respons ketukan instan'],
    },
    {
      key: 'large_button_touch',
      name: '2. Large Button Touch',
      tagline: 'Target Besar & Spasi Luas',
      description: 'Interaksi menggunakan tombol yang lebih besar dan memiliki jarak antar tombol diperlebar untuk meminimalkan risiko salah ketuk/tremor.',
      icon: Maximize2,
      cardBorder: prefs.large_button_touch ? 'border-blue-600 ring-1 ring-blue-600' : 'border-slate-200',
      specs: ['Target sentuh diperbesar (80x80 px)', 'Spasi antar tombol minimum 24 px', 'Debounce filter sentuhan ganda'],
    },
    {
      key: 'one_hand_interaction',
      name: '3. One-Hand Interaction',
      tagline: 'Jangkauan Satu Tangan',
      description: 'Permainan dapat dioperasikan menggunakan satu tangan dengan tata letak interaksi yang disesuaikan dalam radius jangkauan jempol/tangan dominan.',
      icon: Hand,
      cardBorder: prefs.one_hand_interaction ? 'border-blue-600 ring-1 ring-blue-600' : 'border-slate-200',
      specs: ['Kontrol terkonsentrasi di satu sisi', 'Navigasi tanpa peregangan tangan', 'Mode tangan kanan atau tangan kiri'],
    },
    {
      key: 'hand_gesture_recognition',
      name: '4. Hand Gesture Recognition',
      tagline: 'Sensor Gerak Kamera (MediaPipe)',
      description: 'Interaksi menggunakan gerakan tangan yang dideteksi melalui kamera perangkat menggunakan MediaPipe hand tracking tanpa perlu menyentuh layar.',
      icon: Camera,
      cardBorder: prefs.hand_gesture_recognition ? 'border-blue-600 ring-1 ring-blue-600' : 'border-slate-200',
      specs: ['Izin kamera diperlukan sebelum aktivasi', 'Indikator status kamera & visual cue', 'Privasi 100%: video tidak pernah disimpan', 'Opsi tombol alternatif jika gesture sulit'],
      badge: 'MediaPipe AI Ready',
    },
    {
      key: 'audio_instruction',
      name: '5. Audio Instruction',
      tagline: 'Instruksi Suara & Text-to-Speech',
      description: 'Permainan dilengkapi panduan suara audio instruksional untuk membantu siswa memahami alur dan instruksi pembelajaran tanpa lelah visual.',
      icon: Volume2,
      cardBorder: prefs.audio_instruction ? 'border-blue-600 ring-1 ring-blue-600' : 'border-slate-200',
      specs: ['Narasi audio instruksi setiap tahap', 'Dukungan Text-to-Speech bahasa Indonesia', 'Dapat dikombinasikan dengan sentuhan'],
    },
  ];

  return (
    <div className="space-y-5">
      {/* Title & Disclaimers */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-slate-900">
              Konfigurasi 5 Metode Akses Pembelajaran
            </h3>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              Adaptive Motor Profile
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5 max-w-xl">
            Pilih dan aktifkan satu atau beberapa metode akses belajar yang sesuai dengan kondisi koordinasi motorik siswa {studentName}.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all self-start sm:self-auto disabled:bg-blue-400 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>Simpan Preferensi Akses</span>
        </button>
      </div>

      {/* Required Inclusive Learning Disclaimer */}
      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-700 leading-relaxed">
          <p className="font-semibold text-amber-900 mb-0.5">Catatan Inklusif MINDCLASS:</p>
          <p className="italic text-slate-600">
            &ldquo;Access preferences are configurable learning settings based on individual student needs. They are not medical diagnoses.&rdquo;
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Preferensi akses adalah setelan pembelajaran yang disesuaikan secara mandiri oleh guru agar game adaptif menyesuaikan ukuran tombol, jeda waktu, atau kontrol audio bagi siswa Cerebral Palsy.
          </p>
        </div>
      </div>

      {/* Alerts */}
      {successMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* The 5 Interactive Access Method Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {methods.map((m) => {
          const Icon = m.icon;
          const isEnabled = prefs[m.key];
          const isPrimary = prefs.primary_access_method === m.key;

          return (
            <div
              key={m.key}
              className={`bg-white rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between shadow-xs ${m.cardBorder}`}
            >
              <div>
                {/* Header: Icon, Method Title & Toggle */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold bg-blue-50 text-blue-600 border border-blue-100">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleMethod(m.key)}
                      className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors focus:outline-none cursor-pointer ${
                        isEnabled ? 'bg-blue-600' : 'bg-slate-200'
                      }`}
                      title={isEnabled ? 'Nonaktifkan Metode Ini' : 'Aktifkan Metode Ini'}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                          isEnabled ? 'translate-x-5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-slate-900">{m.name}</h4>
                    {m.badge && (
                      <span className="text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {m.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-slate-500 mb-1.5">{m.tagline}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">{m.description}</p>

                  {/* Technical Specifications */}
                  <div className="space-y-1 pt-2.5 border-t border-slate-100">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Karakteristik Adaptif:</p>
                    {m.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-1.5 text-[11px] text-slate-500">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Primary Method Radio Selector */}
              <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                <label
                  onClick={() => setPrimary(m.key)}
                  className="flex items-center gap-2 cursor-pointer select-none"
                >
                  <input
                    type="radio"
                    name="primary_method"
                    checked={isPrimary}
                    onChange={() => setPrimary(m.key)}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className={`text-xs font-semibold ${isPrimary ? 'text-blue-700 font-bold' : 'text-slate-600'}`}>
                    {isPrimary ? '★ Metode Utama (Primary)' : 'Jadikan Metode Utama'}
                  </span>
                </label>

                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                    isEnabled ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isEnabled ? 'Aktif' : 'Mati'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Save Button Bottom */}
      <div className="pt-2 flex items-center justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all disabled:bg-blue-400 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>Simpan Preferensi Akses Siswa</span>
        </button>
      </div>
    </div>
  );
}
