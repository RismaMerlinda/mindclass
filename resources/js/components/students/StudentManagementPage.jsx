import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UserPlus, RefreshCw, CheckCircle2 } from 'lucide-react';

import SummaryCards from './SummaryCards';
import StudentSearchFilter from './StudentSearchFilter';
import StudentList from './StudentList';
import StudentDetailPage from './StudentDetailPage';
import AddStudentModal from './AddStudentModal';
import EditStudentModal from './EditStudentModal';

export default function StudentManagementPage({ teacher, onNavigate }) {
  const [currentMode, setCurrentMode] = useState('list');
  const [selectedStudentId, setSelectedStudentId] = useState(null);

  const [students, setStudents] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [accessFilter, setAccessFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created_at');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const [toastMsg, setToastMsg] = useState(null);
  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter !== 'all') params.status = statusFilter;
      if (accessFilter !== 'all') params.access_method = accessFilter;
      if (sortBy) params.sort_by = sortBy;

      const res = await axios.get('/api/teacher/students', { params });
      if (res.data && res.data.success) {
        setStudents(res.data.data || []);
        if (res.data.summary) {
          setSummary(res.data.summary);
        }
      }
    } catch (err) {
      console.error('Failed to fetch students:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [search, statusFilter, accessFilter, sortBy]);

  const handleResetFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setAccessFilter('all');
    setSortBy('created_at');
  };

  const handleToggleStatus = async (st) => {
    const newStatus = st.status === 'active' ? 'inactive' : 'active';
    try {
      const res = await axios.put(`/api/teacher/students/${st.id}`, {
        name: st.name,
        email: st.email,
        status: newStatus,
      });
      if (res.data && res.data.success) {
        showToast(`Status siswa ${st.name} diubah menjadi ${newStatus === 'active' ? 'Aktif' : 'Nonaktif'}.`);
        fetchStudents();
      }
    } catch (err) {
      console.error('Toggle status error:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-semibold text-white bg-emerald-600">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        </div>
      )}

      {/* DETAIL VIEW MODE */}
      {currentMode === 'detail' && selectedStudentId ? (
        <StudentDetailPage
          studentId={selectedStudentId}
          onBack={() => {
            setCurrentMode('list');
            setSelectedStudentId(null);
            fetchStudents();
          }}
          onStudentUpdated={() => fetchStudents()}
        />
      ) : (
        /* LIST VIEW MODE */
        <>
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  My Students
                </h2>
                <span className="text-[10px] font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
                  Student Management
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Manage your students and personalize their learning experiences.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={fetchStudents}
                title="Muat Ulang Data"
                className="p-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-blue-600 hover:bg-slate-50 shadow-xs transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Add New Student</span>
              </button>
            </div>
          </div>

          {/* 4 Summary Cards */}
          <SummaryCards summary={summary} loading={loading && !summary} />

          {/* Search, Filter & Sorting Bar */}
          <StudentSearchFilter
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            accessFilter={accessFilter}
            onAccessFilterChange={setAccessFilter}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            onResetFilters={handleResetFilters}
          />

          {/* Student List */}
          <StudentList
            students={students}
            loading={loading}
            onAddStudent={() => setIsAddModalOpen(true)}
            onViewDetail={(id) => {
              setSelectedStudentId(id);
              setCurrentMode('detail');
            }}
            onEdit={(st) => {
              setEditingStudent(st);
              setIsEditModalOpen(true);
            }}
            onToggleStatus={handleToggleStatus}
          />
        </>
      )}

      {/* MODAL 1: ADD NEW STUDENT */}
      {isAddModalOpen && (
        <AddStudentModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onStudentCreated={(newStudent) => {
            fetchStudents();
            showToast(`Akun siswa ${newStudent.name} berhasil ditambahkan!`);
          }}
          teacherSchoolName={teacher?.school_name}
        />
      )}

      {/* MODAL 2: EDIT STUDENT */}
      {isEditModalOpen && editingStudent && (
        <EditStudentModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingStudent(null);
          }}
          student={editingStudent}
          onStudentUpdated={(updatedStudent) => {
            fetchStudents();
            showToast(`Data siswa ${updatedStudent.name} berhasil diperbarui.`);
          }}
        />
      )}
    </div>
  );
}
