import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Mail, Building, Phone, Lock, Camera, ArrowLeft, CheckCircle2, AlertCircle, Loader2, ShieldCheck, LogOut } from 'lucide-react';

export default function Profile({ currentUser, onNavigate, onLogout, onUserUpdated }) {
    const [user, setUser] = useState(currentUser || null);
    const [activeTab, setActiveTab] = useState('info'); // 'info' | 'password' | 'photo'

    // Form states
    const [name, setName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [schoolName, setSchoolName] = useState('');

    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [newPasswordConfirmation, setNewPasswordConfirmation] = useState('');

    const [selectedPhoto, setSelectedPhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState(null);

    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const response = await axios.get('/api/user/profile');
                if (response.data && response.data.success) {
                    const u = response.data.data;
                    setUser(u);
                    setName(u.name || '');
                    setPhoneNumber(u.phone_number || '');
                    setSchoolName(u.school?.name || '');
                    if (onUserUpdated) onUserUpdated(u);
                }
            } catch (err) {
                console.error('Failed to load profile:', err);
                if (err.response?.status === 401) {
                    onNavigate('/login');
                }
            }
        };

        loadProfile();
    }, []);

    const handleUpdateInfo = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setSuccessMessage(null);
        setErrorMessage(null);

        try {
            const response = await axios.put('/api/user/profile', {
                name,
                phone_number: phoneNumber,
                school_name: schoolName,
            });

            if (response.data && response.data.success) {
                setSuccessMessage('Profil Anda berhasil diperbarui dan tersimpan di database.');
                const updated = response.data.data;
                setUser(updated);
                if (onUserUpdated) onUserUpdated(updated);
            }
        } catch (err) {
            console.error('Profile update error:', err);
            setErrorMessage(err.response?.data?.message || 'Gagal memperbarui profil.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setSuccessMessage(null);
        setErrorMessage(null);

        try {
            const response = await axios.put('/api/user/profile/password', {
                current_password: currentPassword,
                password: newPassword,
                password_confirmation: newPasswordConfirmation,
            });

            if (response.data && response.data.success) {
                setSuccessMessage(response.data.message || 'Kata sandi berhasil diubah.');
                setCurrentPassword('');
                setNewPassword('');
                setNewPasswordConfirmation('');
            }
        } catch (err) {
            console.error('Password update error:', err);
            if (err.response?.data?.errors) {
                const firstErr = Object.values(err.response.data.errors)[0];
                setErrorMessage(Array.isArray(firstErr) ? firstErr[0] : firstErr);
            } else {
                setErrorMessage(err.response?.data?.message || 'Gagal mengubah kata sandi.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedPhoto(file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const handleUploadPhoto = async (e) => {
        e.preventDefault();
        if (!selectedPhoto) {
            setErrorMessage('Silakan pilih berkas gambar foto profil terlebih dahulu.');
            return;
        }

        setIsLoading(true);
        setSuccessMessage(null);
        setErrorMessage(null);

        const formData = new FormData();
        formData.append('photo', selectedPhoto);

        try {
            const response = await axios.post('/api/user/profile/photo', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (response.data && response.data.success) {
                setSuccessMessage('Foto profil berhasil diperbarui.');
                const updated = response.data.data;
                setUser(updated);
                if (onUserUpdated) onUserUpdated(updated);
                setSelectedPhoto(null);
            }
        } catch (err) {
            console.error('Photo upload error:', err);
            setErrorMessage(err.response?.data?.message || 'Gagal mengunggah foto profil.');
        } finally {
            setIsLoading(false);
        }
    };

    const backPath = user?.role === 'student' ? '/student/learning' : '/teacher/dashboard';

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Navigation Header */}
                <div className="flex items-center justify-between">
                    <button
                        type="button"
                        onClick={() => onNavigate(backPath)}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Kembali ke Dashboard {user?.role === 'student' ? 'Siswa' : 'Guru'}
                    </button>

                    <button
                        type="button"
                        onClick={onLogout}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200 transition-colors cursor-pointer"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                        Keluar (Logout)
                    </button>
                </div>

                {/* Profile Overview Banner */}
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    {/* Avatar */}
                    <div className="relative group">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-blue-600 flex items-center justify-center text-white text-2xl font-bold shadow-xs">
                            {user?.profile_photo_url ? (
                                <img
                                    src={user.profile_photo_url}
                                    alt={user.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span>{user?.name ? user.name.charAt(0).toUpperCase() : 'U'}</span>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() => setActiveTab('photo')}
                            className="absolute -bottom-1 -right-1 p-1.5 rounded-lg bg-blue-600 text-white shadow-xs hover:bg-blue-700 transition-colors cursor-pointer"
                            title="Ganti Foto Profil"
                        >
                            <Camera className="w-3.5 h-3.5" />
                        </button>
                    </div>

                    {/* Basic Info */}
                    <div className="text-center sm:text-left space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                            <h1 className="text-xl font-bold text-slate-900 truncate">
                                {user?.name || 'Pengguna MINDCLASS'}
                            </h1>
                            <span
                                className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                                    user?.role === 'teacher'
                                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                }`}
                            >
                                Peran: {user?.role === 'teacher' ? 'Guru / Pendidik' : 'Siswa Inklusif'}
                            </span>
                        </div>

                        <p className="text-xs text-slate-500 font-medium">
                            {user?.email} &bull; Terdaftar sejak{' '}
                            {user?.created_at ? new Date(user.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }) : '-'}
                        </p>

                        <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-600">
                            <div className="flex items-center gap-1.5">
                                <Building className="w-3.5 h-3.5 text-blue-600" />
                                <span>{user?.school?.name || 'Sekolah belum diatur'}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-blue-600" />
                                <span>{user?.phone_number || 'Nomor telepon belum diatur'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs & Content */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                    {/* Tab Navigation */}
                    <div className="flex border-b border-slate-200 bg-slate-50/70 p-1.5 gap-1.5">
                        <button
                            type="button"
                            onClick={() => { setActiveTab('info'); setSuccessMessage(null); setErrorMessage(null); }}
                            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                activeTab === 'info'
                                    ? 'bg-white text-blue-700 shadow-xs border border-slate-200/80 font-bold'
                                    : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            Informasi Pribadi
                        </button>
                        <button
                            type="button"
                            onClick={() => { setActiveTab('password'); setSuccessMessage(null); setErrorMessage(null); }}
                            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                activeTab === 'password'
                                    ? 'bg-white text-blue-700 shadow-xs border border-slate-200/80 font-bold'
                                    : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            Keamanan &amp; Kata Sandi
                        </button>
                        <button
                            type="button"
                            onClick={() => { setActiveTab('photo'); setSuccessMessage(null); setErrorMessage(null); }}
                            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                activeTab === 'photo'
                                    ? 'bg-white text-blue-700 shadow-xs border border-slate-200/80 font-bold'
                                    : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            Foto Profil
                        </button>
                    </div>

                    <div className="p-6 sm:p-8">
                        {/* Global Feedback Banners */}
                        {successMessage && (
                            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                <div className="text-xs text-emerald-800 font-medium leading-relaxed">
                                    {successMessage}
                                </div>
                            </div>
                        )}

                        {errorMessage && (
                            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                                <div className="text-xs text-red-800 font-medium leading-relaxed">
                                    {errorMessage}
                                </div>
                            </div>
                        )}

                        {/* TAB 1: EDIT INFORMASI */}
                        {activeTab === 'info' && (
                            <form onSubmit={handleUpdateInfo} className="space-y-4 max-w-lg">
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Nama Lengkap
                                    </label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        disabled={isLoading}
                                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Alamat Email <span className="text-slate-400 font-normal">(Terproteksi)</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={user?.email || ''}
                                        disabled
                                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-100/70 text-slate-500 cursor-not-allowed"
                                    />
                                    <p className="mt-1 text-[11px] text-slate-500">
                                        Perubahan email terikat dengan data otentikasi login.
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Peran Akun (Role)
                                    </label>
                                    <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-sm">
                                        <ShieldCheck className="w-4 h-4 text-blue-600" />
                                        <span className="font-semibold capitalize">{user?.role}</span>
                                        <span className="text-xs text-slate-500 ml-auto">Role tidak dapat diubah</span>
                                    </div>
                                </div>

                                {user?.role === 'teacher' && (
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                            Nama Sekolah / Institusi
                                        </label>
                                        <input
                                            type="text"
                                            value={schoolName}
                                            onChange={(e) => setSchoolName(e.target.value)}
                                            disabled={isLoading}
                                            className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                        />
                                    </div>
                                )}

                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Nomor Telepon
                                    </label>
                                    <input
                                        type="text"
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        disabled={isLoading}
                                        placeholder="08123456789"
                                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="py-2.5 px-6 rounded-xl font-semibold text-xs text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                                    >
                                        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                                        <span>Simpan Perubahan Profil</span>
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* TAB 2: GANTI KATA SANDI */}
                        {activeTab === 'password' && (
                            <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-lg">
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Kata Sandi Saat Ini
                                    </label>
                                    <input
                                        type="password"
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        disabled={isLoading}
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Kata Sandi Baru (Min. 8 Karakter)
                                    </label>
                                    <input
                                        type="password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        disabled={isLoading}
                                        placeholder="Min. 8 karakter baru"
                                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Konfirmasi Kata Sandi Baru
                                    </label>
                                    <input
                                        type="password"
                                        value={newPasswordConfirmation}
                                        onChange={(e) => setNewPasswordConfirmation(e.target.value)}
                                        disabled={isLoading}
                                        placeholder="Ulangi kata sandi baru"
                                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="py-2.5 px-6 rounded-xl font-semibold text-xs text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                                    >
                                        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                                        <span>Perbarui Kata Sandi</span>
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* TAB 3: FOTO PROFIL */}
                        {activeTab === 'photo' && (
                            <form onSubmit={handleUploadPhoto} className="space-y-5 max-w-lg">
                                <p className="text-xs text-slate-600 leading-relaxed">
                                    Unggah foto profil dalam format JPG, PNG, atau WEBP (maksimal 2 MB).
                                </p>

                                <div className="flex items-center gap-5">
                                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                                        {photoPreview ? (
                                            <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                                        ) : user?.profile_photo_url ? (
                                            <img src={user.profile_photo_url} alt={user.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <User className="w-8 h-8 text-slate-400" />
                                        )}
                                    </div>

                                    <div>
                                        <input
                                            type="file"
                                            id="photo-input"
                                            accept="image/png, image/jpeg, image/webp"
                                            onChange={handlePhotoChange}
                                            disabled={isLoading}
                                            className="text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                                        />
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={isLoading || !selectedPhoto}
                                        className="py-2.5 px-6 rounded-xl font-semibold text-xs text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-300 shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                                    >
                                        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                                        <span>Unggah Foto Profil</span>
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
