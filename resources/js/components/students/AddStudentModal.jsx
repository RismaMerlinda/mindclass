import React, { useState } from 'react';
import axios from 'axios';
import {
  X,
  UserPlus,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Info,
  ShieldCheck,
  Building,
} from 'lucide-react';

export default function AddStudentModal({ isOpen, onClose, onStudentCreated, teacherSchoolName }) {
  const [activeTab, setActiveTab] = useState('basic'); // 'basic' | 'learning' | 'account' | 'access'

  const [form, setForm] = useState({
    name: '',
    student_code: '',
    date_of_birth: '',
    gender: 'Laki-laki',
    class_grade: 'Fase A (Inklusif)',
    learning_notes: '',
    email: '',
    password: '',
    phone_number: '',
    standard_touch: true,
    large_button_touch: false,
    one_hand_interaction: false,
    hand_gesture_recognition: false,
    audio_instruction: true,
    primary_access_method: 'standard_touch',
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  if (!isOpen) return null;

  const handleNameChange = (val) => {
    const updated = { ...form, name: val };
    if (!form.email || form.email.endsWith('@mindclass.sch.id')) {
      const slug = val
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '.')
        .replace(/\.+/g, '.')
        .replace(/^\.|\.$/g, '');
      if (slug) {
        updated.email = `${slug}@mindclass.sch.id`;
      }
    }
    setForm(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const res = await axios.post('/api/teacher/students', form);
      if (res.data && res.data.success) {
        setSuccessMsg(`Siswa ${res.data.data.name} berhasil didaftarkan ke sistem!`);
        if (onStudentCreated) onStudentCreated(res.data.data);
        setTimeout(() => {
          onClose();
          setSuccessMsg(null);
        }, 1500);
      }
    } catch (err) {
      console.error('Failed to create student:', err);
      const msg = err.response?.data?.message || 'Gagal menambahkan siswa. Pastikan email belum pernah terdaftar.';
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-2xl p-6 sm:p-7 max-w-2xl w-full shadow-xl border border-slate-200 max-h-[90vh] flex flex-col justify-between overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Tambah Akun &amp; Profil Siswa Baru</h3>
              <p className="text-xs text-slate-500">MINDCLASS Inclusive Student Creator</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation inside modal */}
        <div className="flex items-center gap-1.5 py-2.5 border-b border-slate-100 overflow-x-auto text-xs font-semibold">
          {[
            { id: 'basic', label: '1. Informasi Dasar' },
            { id: 'learning', label: '2. Info Pembelajaran' },
            { id: 'account', label: '3. Akun Login' },
            { id: 'access', label: '4. Preferensi Akses' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === t.id ? 'bg-blue-50 text-blue-700 font-bold border border-blue-200' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto py-4 space-y-4 px-1">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* TAB 1: BASIC INFORMATION */}
          {activeTab === 'basic' && (
            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Lengkap Siswa *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Contoh: Bima Sakti Ramadhan"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Student ID / Kode Siswa (Opsional)
                  </label>
                  <input
                    type="text"
                    value={form.student_code}
                    onChange={(e) => setForm({ ...form, student_code: e.target.value })}
                    placeholder="Otomatis: MC-2026-XXXX"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-900"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">Biarkan kosong untuk kode otomatis.</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Jenis Kelamin
                  </label>
                  <select
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-900"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tanggal Lahir (Opsional)
                </label>
                <input
                  type="date"
                  value={form.date_of_birth}
                  onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-900"
                />
              </div>

              <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 flex items-start gap-2 text-[11px] text-blue-900">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-blue-600" />
                <span>Privasi data anak terjamin. Sistem tidak meminta maupun menyimpan riwayat rekam medis pribadi.</span>
              </div>
            </div>
          )}

          {/* TAB 2: LEARNING INFORMATION */}
          {activeTab === 'learning' && (
            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Sekolah Inklusi / Asal Lembaga
                </label>
                <div className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-medium flex items-center gap-2">
                  <Building className="w-4 h-4 text-blue-600" />
                  <span>{teacherSchoolName || 'Sekolah Inklusi MINDCLASS'}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kelas / Fase Pendidikan Inklusif
                </label>
                <input
                  type="text"
                  value={form.class_grade}
                  onChange={(e) => setForm({ ...form, class_grade: e.target.value })}
                  placeholder="Contoh: Fase A / Kelas 1-LB"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Catatan Pembelajaran Guru (Opsional)
                </label>
                <textarea
                  rows="3"
                  value={form.learning_notes}
                  onChange={(e) => setForm({ ...form, learning_notes: e.target.value })}
                  placeholder="Contoh: Siswa menyukai stimulus warna cerah dan membutuhkan tombol dengan respon sentuhan lambat/debounce..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-900 resize-none"
                />
              </div>
            </div>
          )}

          {/* TAB 3: ACCOUNT INFORMATION */}
          {activeTab === 'account' && (
            <div className="space-y-3.5">
              <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 flex items-start gap-2 text-[11px] text-blue-900">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-blue-600" />
                <span>Akun siswa dibuat langsung oleh guru. Peran pengguna otomatis ditetapkan sebagai <strong>student</strong>.</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Login Siswa *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="bima@mindclass.sch.id"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kata Sandi Awal Siswa * (Min. 6 Karakter)
                </label>
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Min. 6 karakter aman"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  No. Telepon / WhatsApp Wali (Opsional)
                </label>
                <input
                  type="tel"
                  value={form.phone_number}
                  onChange={(e) => setForm({ ...form, phone_number: e.target.value })}
                  placeholder="08123456789"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-900"
                />
              </div>
            </div>
          )}

          {/* TAB 4: INITIAL ACCESS PREFERENCES */}
          {activeTab === 'access' && (
            <div className="space-y-3.5">
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
                <p className="font-semibold mb-0.5">Pilih Metode Akses Awal Siswa:</p>
                <p className="text-[11px] text-amber-800">Anda dapat menyesuaikan kembali preferensi akses ini kapan saja setelah siswa didaftarkan.</p>
              </div>

              <div className="space-y-2">
                {[
                  { key: 'standard_touch', name: '1. Standard Touch', desc: 'Sentuhan tombol ukuran standar' },
                  { key: 'large_button_touch', name: '2. Large Button Touch', desc: 'Tombol besar & spasi lebar untuk antisipasi tremor' },
                  { key: 'one_hand_interaction', name: '3. One-Hand Interaction', desc: 'Kontrol mudah dijangkau satu tangan dominan' },
                  { key: 'hand_gesture_recognition', name: '4. Hand Gesture Recognition', desc: 'Deteksi gerakan tangan kamera (MediaPipe)' },
                  { key: 'audio_instruction', name: '5. Audio Instruction', desc: 'Panduan audio & text-to-speech' },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={form[item.key]}
                        onChange={(e) => setForm({ ...form, [item.key]: e.target.checked })}
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                      />
                      <div>
                        <p className="text-xs font-semibold text-slate-900">{item.name}</p>
                        <p className="text-[10px] text-slate-500">{item.desc}</p>
                      </div>
                    </div>

                    <input
                      type="radio"
                      name="primary_radio"
                      checked={form.primary_access_method === item.key}
                      onChange={() => setForm({ ...form, [item.key]: true, primary_access_method: item.key })}
                      title="Jadikan metode utama"
                      className="text-blue-600 focus:ring-blue-500"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Modal Footer Actions */}
          <div className="pt-3.5 border-t border-slate-200 flex items-center justify-between">
            <div className="text-[11px] text-slate-400">
              {activeTab !== 'access' ? 'Pastikan tab 1-4 telah diperiksa.' : 'Siap menyimpan data siswa.'}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Batal
              </button>

              <button
                type="submit"
                disabled={submitting || !form.name || !form.email || !form.password}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs flex items-center gap-2 disabled:bg-blue-400 transition-all cursor-pointer"
              >
                {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Simpan Siswa</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
