import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Sparkles,
    UserPlus,
    BookPlus,
    X,
    Loader2,
    CheckCircle2,
    AlertCircle,
    BookOpen,
    Users,
    Search,
    Activity,
    ShieldCheck,
    Calendar,
    Mail,
    Phone,
    ArrowLeft,
    Layers,
    FileText,
    BrainCircuit,
    Info
} from 'lucide-react';

import DashboardSidebar from './DashboardSidebar';
import DashboardNavbar from './DashboardNavbar';
import DashboardStats from './DashboardStats';
import ActivityChart from './ActivityChart';
import RecentStudents from './RecentStudents';
import RecentMaterials from './RecentMaterials';
import QuickActions from './QuickActions';
import StudentManagementPage from '../students/StudentManagementPage';
import AddStudentModal from '../students/AddStudentModal';
import GameGeneratorPage from '../generator/GameGeneratorPage';

export default function TeacherDashboard({ currentUser, onNavigate, onLogout }) {
    const [user, setUser] = useState(currentUser || null);
    const [activeView, setActiveView] = useState('dashboard');
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    // Data states
    const [overviewData, setOverviewData] = useState(null);
    const [overviewLoading, setOverviewLoading] = useState(true);

    const [activityData, setActivityData] = useState([]);
    const [activityLoading, setActivityLoading] = useState(true);

    const [recentStudents, setRecentStudents] = useState([]);
    const [studentsLoading, setStudentsLoading] = useState(true);

    const [recentMaterials, setRecentMaterials] = useState([]);
    const [materialsLoading, setMaterialsLoading] = useState(true);

    // Full collections for sub-views
    const [allStudents, setAllStudents] = useState([]);
    const [allMaterials, setAllMaterials] = useState([]);
    const [studentSearch, setStudentSearch] = useState('');
    const [materialSearch, setMaterialSearch] = useState('');

    // Modal states
    const [showStudentModal, setShowStudentModal] = useState(false);
    const [showMaterialModal, setShowMaterialModal] = useState(false);
    const [showGameModal, setShowGameModal] = useState(false);

    // Forms
    const [studentForm, setStudentForm] = useState({
        name: '',
        email: '',
        password: '',
        phone_number: '',
    });
    const [studentSubmitting, setStudentSubmitting] = useState(false);
    const [studentFeedback, setStudentFeedback] = useState({ success: null, error: null });

    const [materialForm, setMaterialForm] = useState({
        title: '',
        subject: '',
        grade_level: '',
        description: '',
        content: '',
    });
    const [materialSubmitting, setMaterialSubmitting] = useState(false);
    const [materialFeedback, setMaterialFeedback] = useState({ success: null, error: null });

    // Toast alerts
    const [toastMessage, setToastMessage] = useState(null);

    const showToast = (message, type = 'success') => {
        setToastMessage({ message, type });
        setTimeout(() => setToastMessage(null), 4000);
    };

    useEffect(() => {
        if (currentUser) {
            setUser(currentUser);
        }
    }, [currentUser]);

    // Data fetching functions
    const fetchOverview = async () => {
        setOverviewLoading(true);
        try {
            const res = await axios.get('/api/teacher/dashboard/overview');
            if (res.data && res.data.success) {
                setOverviewData(res.data.data);
            }
        } catch (err) {
            console.error('Failed to fetch overview stats:', err);
        } finally {
            setOverviewLoading(false);
        }
    };

    const fetchActivity = async () => {
        setActivityLoading(true);
        try {
            const res = await axios.get('/api/teacher/dashboard/activity');
            if (res.data && res.data.success) {
                setActivityData(res.data.data?.trend || []);
            }
        } catch (err) {
            console.error('Failed to fetch activity stats:', err);
        } finally {
            setActivityLoading(false);
        }
    };

    const fetchRecentStudents = async () => {
        setStudentsLoading(true);
        try {
            const res = await axios.get('/api/teacher/dashboard/recent-students');
            if (res.data && res.data.success) {
                setRecentStudents(Array.isArray(res.data.data) ? res.data.data : []);
            }
        } catch (err) {
            console.error('Failed to fetch recent students:', err);
        } finally {
            setStudentsLoading(false);
        }
    };

    const fetchRecentMaterials = async () => {
        setMaterialsLoading(true);
        try {
            const res = await axios.get('/api/teacher/dashboard/recent-materials');
            if (res.data && res.data.success) {
                setRecentMaterials(Array.isArray(res.data.data) ? res.data.data : []);
            }
        } catch (err) {
            console.error('Failed to fetch recent materials:', err);
        } finally {
            setMaterialsLoading(false);
        }
    };

    const fetchAllStudents = async () => {
        try {
            const res = await axios.get('/api/teacher/students');
            if (res.data && res.data.success) {
                setAllStudents(Array.isArray(res.data.data) ? res.data.data : []);
            }
        } catch (err) {
            console.error('Failed to fetch all students:', err);
        }
    };

    const fetchAllMaterials = async () => {
        try {
            const res = await axios.get('/api/teacher/materials');
            if (res.data && res.data.success) {
                setAllMaterials(Array.isArray(res.data.data) ? res.data.data : []);
            }
        } catch (err) {
            console.error('Failed to fetch all materials:', err);
        }
    };

    useEffect(() => {
        fetchOverview();
        fetchActivity();
        fetchRecentStudents();
        fetchRecentMaterials();
        fetchAllStudents();
        fetchAllMaterials();
    }, []);

    const handleCreateStudent = async (e) => {
        e.preventDefault();
        setStudentSubmitting(true);
        setStudentFeedback({ success: null, error: null });

        try {
            const res = await axios.post('/api/teacher/students', studentForm);
            if (res.data && res.data.success) {
                setStudentFeedback({
                    success: `Akun siswa "${res.data.data.name}" (${res.data.data.email}) berhasil dibuat!`,
                    error: null,
                });
                setStudentForm({ name: '', email: '', password: '', phone_number: '' });
                
                fetchOverview();
                fetchRecentStudents();
                fetchAllStudents();
                showToast(`Siswa "${res.data.data.name}" berhasil ditambahkan.`);
                
                setTimeout(() => {
                    setShowStudentModal(false);
                    setStudentFeedback({ success: null, error: null });
                }, 1800);
            }
        } catch (err) {
            console.error('Student create error:', err);
            const msg = err.response?.data?.message || 'Gagal mendaftarkan akun siswa. Pastikan email belum terdaftar.';
            setStudentFeedback({ success: null, error: msg });
        } finally {
            setStudentSubmitting(false);
        }
    };

    const handleCreateMaterial = async (e) => {
        e.preventDefault();
        setMaterialSubmitting(true);
        setMaterialFeedback({ success: null, error: null });

        try {
            const res = await axios.post('/api/teacher/materials', materialForm);
            if (res.data && res.data.success) {
                setMaterialFeedback({
                    success: `Materi "${res.data.data.title}" berhasil disimpan!`,
                    error: null,
                });
                setMaterialForm({ title: '', subject: '', grade_level: '', description: '', content: '' });

                fetchOverview();
                fetchRecentMaterials();
                fetchAllMaterials();
                showToast(`Materi "${res.data.data.title}" berhasil dibuat.`);

                setTimeout(() => {
                    setShowMaterialModal(false);
                    setMaterialFeedback({ success: null, error: null });
                }, 1800);
            }
        } catch (err) {
            console.error('Material create error:', err);
            const msg = err.response?.data?.message || 'Gagal menyimpan materi pembelajaran.';
            setMaterialFeedback({ success: null, error: msg });
        } finally {
            setMaterialSubmitting(false);
        }
    };

    const activeUser = currentUser || user;
    const teacherInfo = {
        name: activeUser?.name || 'Bapak/Ibu Guru',
        email: activeUser?.email || '',
        school_name: activeUser?.school?.name || overviewData?.school_name || 'Sekolah Inklusi MINDCLASS',
    };

    const filteredStudents = allStudents.filter(s => 
        (s.name && s.name.toLowerCase().includes(studentSearch.toLowerCase())) ||
        (s.email && s.email.toLowerCase().includes(studentSearch.toLowerCase()))
    );

    const filteredMaterials = allMaterials.filter(m => 
        (m.title && m.title.toLowerCase().includes(materialSearch.toLowerCase())) ||
        (m.subject && m.subject.toLowerCase().includes(materialSearch.toLowerCase()))
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex font-sans antialiased text-slate-800">
            {/* Sidebar */}
            <DashboardSidebar
                activeView={activeView}
                onSelectView={(v) => setActiveView(v)}
                isCollapsed={isSidebarCollapsed}
                onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                mobileOpen={mobileOpen}
                onCloseMobile={() => setMobileOpen(false)}
                onLogout={onLogout}
                onNavigate={onNavigate}
            />

            {/* Main Content Area */}
            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>
                {/* Top Navbar */}
                <DashboardNavbar
                    activeView={activeView}
                    teacher={teacherInfo}
                    onOpenMobile={() => setMobileOpen(true)}
                    onNavigate={onNavigate}
                    onLogout={onLogout}
                    isSidebarCollapsed={isSidebarCollapsed}
                />

                {/* Toast Notification */}
                {toastMessage && (
                    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
                        <div className={`px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-semibold text-white ${
                            toastMessage.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'
                        }`}>
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>{toastMessage.message}</span>
                        </div>
                    </div>
                )}

                {/* Sub-view Content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
                    {/* 1. DASHBOARD OVERVIEW VIEW */}
                    {activeView === 'dashboard' && (
                        <>
                            {/* Welcome Banner */}
                            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8 shadow-xs border border-slate-800">
                                <div className="relative z-10 max-w-3xl space-y-2.5">
                                    <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-xs font-semibold text-blue-200 border border-blue-400/30">
                                        <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                                        <span>{teacherInfo.school_name}</span>
                                    </div>
                                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                                        Selamat Datang, {teacherInfo.name}!
                                    </h2>
                                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                                        Kelola data siswa dan hadirkan pengalaman belajar inklusif bersama MINDCLASS. Pantau perkembangan motorik dan aktivitas pembelajaran adaptif anak dengan Cerebral Palsy secara terpadu.
                                    </p>
                                </div>
                            </div>

                            {/* 4 Statistics Cards */}
                            <DashboardStats
                                stats={overviewData}
                                loading={overviewLoading}
                                onCardClick={(key) => {
                                    if (key === 'students') setActiveView('students');
                                    if (key === 'materials') setActiveView('materials');
                                    if (key === 'generator') setActiveView('generator');
                                    if (key === 'activities') setActiveView('activities');
                                }}
                            />

                            {/* Quick Actions */}
                            <QuickActions
                                onAddStudent={() => setShowStudentModal(true)}
                                onCreateMaterial={() => setShowMaterialModal(true)}
                                onGenerateGame={() => setActiveView('generator')}
                            />

                            {/* Activity Chart Section */}
                            <ActivityChart
                                data={activityData}
                                loading={activityLoading}
                            />

                            {/* Two-column Lists: Recent Students & Recent Materials */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <RecentStudents
                                    students={recentStudents}
                                    loading={studentsLoading}
                                    onAddStudent={() => setShowStudentModal(true)}
                                    onViewAll={() => setActiveView('students')}
                                />

                                <RecentMaterials
                                    materials={recentMaterials}
                                    loading={materialsLoading}
                                    onCreateMaterial={() => setShowMaterialModal(true)}
                                    onViewAll={() => setActiveView('materials')}
                                />
                            </div>
                        </>
                    )}

                    {/* 2. MY STUDENTS VIEW */}
                    {activeView === 'students' && (
                        <StudentManagementPage
                            teacher={teacherInfo}
                            onNavigate={onNavigate}
                        />
                    )}

                    {/* 3. LEARNING MATERIALS VIEW */}
                    {activeView === 'materials' && (
                        <div className="space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                                            <BookOpen className="w-4 h-4" />
                                        </div>
                                        <h2 className="text-lg font-bold text-slate-900">Materi Pembelajaran Kurikulum</h2>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Koleksi materi pelajaran Anda untuk diadaptasikan menjadi permainan edukatif inklusif.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowMaterialModal(true)}
                                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
                                >
                                    <BookPlus className="w-4 h-4" />
                                    <span>+ Buat Materi Baru</span>
                                </button>
                            </div>

                            {/* Search Bar */}
                            <div className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200 shadow-xs max-w-md">
                                <Search className="w-4 h-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Cari judul atau mata pelajaran..."
                                    value={materialSearch}
                                    onChange={(e) => setMaterialSearch(e.target.value)}
                                    className="w-full text-xs bg-transparent focus:outline-none text-slate-900 placeholder:text-slate-400"
                                />
                                {materialSearch && (
                                    <button onClick={() => setMaterialSearch('')} className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer">
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>

                            {/* Materials Grid */}
                            {filteredMaterials.length === 0 ? (
                                <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center flex flex-col items-center justify-center shadow-xs">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                                        <BookOpen className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-sm font-bold text-slate-900">
                                        {allMaterials.length === 0 ? 'Belum Ada Materi Pembelajaran' : 'Materi Tidak Ditemukan'}
                                    </h4>
                                    <p className="text-xs text-slate-500 max-w-sm mt-1 mb-4">
                                        {allMaterials.length === 0
                                            ? 'Tambahkan materi kurikulum pertama Anda untuk dihubungkan ke generator game adaptif.'
                                            : `Tidak ada materi yang cocok dengan pencarian "${materialSearch}".`}
                                    </p>
                                    {allMaterials.length === 0 && (
                                        <button
                                            type="button"
                                            onClick={() => setShowMaterialModal(true)}
                                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
                                        >
                                            <BookPlus className="w-4 h-4" />
                                            <span>Buat Materi Pertama</span>
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {filteredMaterials.map((mat) => (
                                        <div
                                            key={mat.id}
                                            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between"
                                        >
                                            <div>
                                                <div className="flex items-center justify-between mb-2.5">
                                                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                                                        {mat.subject}
                                                    </span>
                                                    <span className="text-[10px] text-slate-400">
                                                        {new Date(mat.created_at).toLocaleDateString('id-ID', {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            year: 'numeric'
                                                        })}
                                                    </span>
                                                </div>
                                                <h3 className="text-sm font-bold text-slate-900 mb-1 line-clamp-1">
                                                    {mat.title}
                                                </h3>
                                                <p className="text-xs text-slate-500 line-clamp-3 mb-4 leading-relaxed">
                                                    {mat.description || 'Tidak ada deskripsi singkat.'}
                                                </p>
                                            </div>

                                            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                                                <span className="text-slate-500 text-[11px] flex items-center gap-1">
                                                    <Layers className="w-3.5 h-3.5 text-slate-400" />
                                                    Tingkat: {mat.grade_level || 'Semua'}
                                                </span>
                                                <button
                                                    onClick={() => setActiveView('generator')}
                                                    className="font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                                                >
                                                    Generate Game &rarr;
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* 4. GAME GENERATOR VIEW */}
                    {activeView === 'generator' && (
                        <GameGeneratorPage
                            teacher={teacherInfo}
                            onNavigate={onNavigate}
                        />
                    )}

                    {/* 5. PLACEHOLDER VIEWS */}
                    {['activities', 'verification'].includes(activeView) && (
                        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-xl mx-auto shadow-xs space-y-4">
                            <div className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center text-blue-600 bg-blue-50 border border-blue-100">
                                {activeView === 'activities' && <Activity className="w-6 h-6" />}
                                {activeView === 'verification' && <ShieldCheck className="w-6 h-6" />}
                            </div>

                            <div className="space-y-1.5">
                                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 uppercase tracking-wider">
                                    Roadmap Sistem
                                </span>
                                <h3 className="text-base font-bold text-slate-900">
                                    {activeView === 'activities' && 'Detail Riwayat & Analitik Aktivitas Siswa'}
                                    {activeView === 'verification' && 'Sistem Verifikasi Akses Belajar (LAV)'}
                                </h3>
                                <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
                                    {activeView === 'activities' &&
                                        'Halaman ini akan menampilkan log sesi waktu nyata, durasi belajar, tingkat ketepatan sentuhan/gerak, dan perkembangan kognitif anak secara terperinci.'}
                                    {activeView === 'verification' &&
                                        'Modul Learning Access Verification (LAV) untuk memastikan anak mendapatkan pengaturan ukuran target, debounce filter, dan asistensi input yang optimal.'}
                                </p>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="button"
                                    onClick={() => setActiveView('dashboard')}
                                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all cursor-pointer shadow-xs"
                                >
                                    Kembali ke Dashboard Overview
                                </button>
                            </div>
                        </div>
                    )}
                </main>
            </div>

            {/* MODAL 1: TAMBAH SISWA BARU */}
            {showStudentModal && (
                <AddStudentModal
                    isOpen={showStudentModal}
                    onClose={() => setShowStudentModal(false)}
                    onStudentCreated={(newStudent) => {
                        fetchOverview();
                        fetchRecentStudents();
                        fetchAllStudents();
                        showToast(`Akun siswa "${newStudent.name}" berhasil ditambahkan!`);
                    }}
                    teacherSchoolName={teacherInfo.school_name}
                />
            )}

            {/* MODAL 2: BUAT MATERI PEMBELAJARAN BARU */}
            {showMaterialModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
                    <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl border border-slate-200 space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                                    <BookPlus className="w-4 h-4" />
                                </div>
                                <h3 className="text-sm font-bold text-slate-900">Buat Materi Pembelajaran Baru</h3>
                            </div>
                            <button
                                onClick={() => {
                                    setShowMaterialModal(false);
                                    setMaterialFeedback({ success: null, error: null });
                                }}
                                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {materialFeedback.success && (
                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                <span>{materialFeedback.success}</span>
                            </div>
                        )}

                        {materialFeedback.error && (
                            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                                <span>{materialFeedback.error}</span>
                            </div>
                        )}

                        <form onSubmit={handleCreateMaterial} className="space-y-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Judul Materi Pembelajaran *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={materialForm.title}
                                    onChange={(e) => setMaterialForm({ ...materialForm, title: e.target.value })}
                                    placeholder="Contoh: Pengenalan Bentuk & Warna Geometri"
                                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Mata Pelajaran *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={materialForm.subject}
                                        onChange={(e) => setMaterialForm({ ...materialForm, subject: e.target.value })}
                                        placeholder="Matematika / Tematik"
                                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Tingkat / Fase (Opsional)
                                    </label>
                                    <input
                                        type="text"
                                        value={materialForm.grade_level}
                                        onChange={(e) => setMaterialForm({ ...materialForm, grade_level: e.target.value })}
                                        placeholder="Fase A / SD-LB Kelas 1"
                                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Deskripsi Singkat (Opsional)
                                </label>
                                <input
                                    type="text"
                                    value={materialForm.description}
                                    onChange={(e) => setMaterialForm({ ...materialForm, description: e.target.value })}
                                    placeholder="Stimulus visual untuk pengenalan bentuk dasar lingkaran & segitiga"
                                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Isi Materi / Prompt Konsep (Opsional)
                                </label>
                                <textarea
                                    rows="3"
                                    value={materialForm.content}
                                    onChange={(e) => setMaterialForm({ ...materialForm, content: e.target.value })}
                                    placeholder="Tuliskan tujuan instruksional atau butir-butir stimulus materi di sini..."
                                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 resize-none"
                                />
                            </div>

                            <div className="pt-2 flex items-center justify-end gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => setShowMaterialModal(false)}
                                    className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={materialSubmitting}
                                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs flex items-center gap-2 disabled:bg-blue-400 cursor-pointer"
                                >
                                    {materialSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                                    <span>Simpan Materi</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
