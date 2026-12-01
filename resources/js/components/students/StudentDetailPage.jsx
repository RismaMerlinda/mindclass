import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  ArrowLeft,
  User,
  Building,
  Calendar,
  Mail,
  Phone,
  Layers,
  Sliders,
  Activity,
  FileText,
  Edit3,
  Power,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Loader2
} from 'lucide-react';

import AccessPreferencesCard from './AccessPreferencesCard';
import LearningActivitySummary from './LearningActivitySummary';
import TeacherNotesSection from './TeacherNotesSection';
import EditStudentModal from './EditStudentModal';

export default function StudentDetailPage({ studentId, onBack, onStudentUpdated }) {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'access' | 'activity' | 'notes'
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [toggleLoading, setToggleLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const fetchStudentDetail = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`/api/teacher/students/${studentId}`);
      if (res.data && res.data.success) {
        setStudent(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch student details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (studentId) {
      fetchStudentDetail();
    }
  }, [studentId]);

  const handleToggleStatus = async () => {
    if (!student) return;
    const newStatus = student.status === 'active' ? 'inactive' : 'active';
    setToggleLoading(true);
    try {
      const res = await axios.put(`/api/teacher/students/${student.id}`, {
        name: student.name,
        email: student.email,
        status: newStatus,
      });
      if (res.data && res.data.success) {
        setStudent(res.data.data);
        if (onStudentUpdated) onStudentUpdated(res.data.data);
        showToast(`Status siswa berhasil diubah menjadi: ${newStatus === 'active' ? 'Aktif' : 'Nonaktif'}`);
      }
    } catch (err) {
      console.error('Failed to toggle status:', err);
    } finally {
      setToggleLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-5 w-32 bg-slate-200 rounded-xl"></div>
        <div className="h-40 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs"></div>
        <div className="h-60 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs"></div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 shadow-xs">
        <h4 className="text-sm font-bold text-slate-900">Siswa tidak ditemukan</h4>
        <p className="text-xs text-slate-500 mt-1 mb-4">Data siswa mungkin telah dihapus atau Anda tidak memiliki akses.</p>
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold cursor-pointer"
        >
          Kembali ke Daftar Siswa
        </button>
      </div>
    );
  }

  const initials = student.name
    ? student.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : 'S';

  const isActive = student.status === 'active';

  return (
    <div className="space-y-5">
      {/* Toast Alert */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-semibold text-white bg-emerald-600">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        </div>
      )}

      {/* Top Back Navigation */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Siswa</span>
        </button>
      </div>

      {/* Header Profile Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white font-bold text-xl flex items-center justify-center shadow-xs shrink-0">
              {initials}
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-bold text-slate-900">{student.name}</h2>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-100 text-slate-500 border-slate-200'
                  }`}
                >
                  {isActive ? 'Aktif' : 'Nonaktif'}
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-100 text-slate-700">
                  {student.student_code}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-blue-600" />
                  {student.school_name || 'Sekolah Inklusi'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-600" />
                  {student.class_grade || 'Kelas Inklusif'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-blue-600" />
                  Bergabung: {student.created_date_formatted}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              onClick={() => setIsEditOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:border-blue-600 hover:text-blue-600 text-xs font-semibold text-slate-700 shadow-xs transition-all cursor-pointer"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Profil</span>
            </button>

            <button
              onClick={handleToggleStatus}
              disabled={toggleLoading}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                isActive
                  ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
              }`}
            >
              <Power className="w-4 h-4" />
              <span>{isActive ? 'Nonaktifkan' : 'Aktifkan Akun'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2 overflow-x-auto text-xs font-semibold">
        {[
          { key: 'overview', label: 'Overview Biodata', icon: User },
          { key: 'access', label: '5 Metode Akses Pembelajaran', icon: Sliders, badge: 'Penting' },
          { key: 'activity', label: 'Ringkasan Aktivitas Belajar', icon: Activity },
          { key: 'notes', label: 'Catatan Guru', icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          const isTabActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                isTabActive
                  ? 'bg-blue-50 text-blue-700 border border-blue-200/80 font-bold'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                  isTabActive ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-800'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT */}

      {/* 1. OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card: Account & Credentials */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Informasi Akun Belajar Siswa</span>
            </h4>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Email Akun (Login):</span>
                <span className="font-bold text-slate-900">{student.email}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Student ID / Kode:</span>
                <span className="font-mono font-bold text-blue-600">{student.student_code}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Peran Pengguna:</span>
                <span className="font-semibold text-slate-700 uppercase">{student.role}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">No. Telp Wali / WhatsApp:</span>
                <span className="font-medium text-slate-900">{student.phone_number || '-'}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-slate-500">Status Akun:</span>
                <span className={`font-semibold ${isActive ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {isActive ? 'Aktif (Dapat Login)' : 'Nonaktif (Login Dibekukan)'}
                </span>
              </div>
            </div>
          </div>

          {/* Card: Personal & Learning Profile */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>Profil Pendidikan &amp; Kebutuhan Akses</span>
            </h4>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Jenis Kelamin:</span>
                <span className="font-bold text-slate-900">{student.gender || '-'}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Tanggal Lahir:</span>
                <span className="font-bold text-slate-900">{student.date_of_birth_formatted || '-'}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Kelas / Fase:</span>
                <span className="font-bold text-slate-900">{student.class_grade || 'Kelas Inklusif'}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Metode Akses Utama:</span>
                <span className="font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                  {student.primary_access_method?.replace(/_/g, ' ') || 'Standard Touch'}
                </span>
              </div>
              <div className="pt-2">
                <span className="text-slate-500 block mb-1">Catatan Pembelajaran:</span>
                <p className="text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                  {student.learning_notes || 'Belum ada catatan pembelajaran khusus.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. ACCESS PREFERENCES TAB */}
      {activeTab === 'access' && (
        <AccessPreferencesCard
          studentId={student.id}
          studentName={student.name}
          initialPreferences={student.access_preferences}
          onSaved={(updatedPrefs) => {
            setStudent({ ...student, access_preferences: updatedPrefs, primary_access_method: updatedPrefs.primary_access_method });
            if (onStudentUpdated) onStudentUpdated({ ...student, access_preferences: updatedPrefs });
          }}
        />
      )}

      {/* 3. LEARNING ACTIVITY TAB */}
      {activeTab === 'activity' && (
        <LearningActivitySummary
          studentId={student.id}
          studentName={student.name}
        />
      )}

      {/* 4. TEACHER NOTES TAB */}
      {activeTab === 'notes' && (
        <TeacherNotesSection
          studentId={student.id}
          studentName={student.name}
        />
      )}

      {/* Edit Student Modal */}
      {isEditOpen && (
        <EditStudentModal
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
          student={student}
          onStudentUpdated={(updated) => {
            setStudent(updated);
            if (onStudentUpdated) onStudentUpdated(updated);
            showToast('Profil siswa berhasil diperbarui.');
          }}
        />
      )}
    </div>
  );
}
