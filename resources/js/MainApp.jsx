import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Sparkles } from 'lucide-react';

// Public Landing Page Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Accessibility from './components/Accessibility';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Feature 2: Auth & Profile Components
import Login from './components/auth/Login';
import RegisterTeacher from './components/auth/RegisterTeacher';
import ForgotPassword from './components/auth/ForgotPassword';
import ResetPassword from './components/auth/ResetPassword';
import Profile from './components/profile/Profile';
import TeacherDashboard from './components/dashboard/TeacherDashboard';
import StudentLearning from './components/dashboard/StudentLearning';

export default function MainApp() {
    const [currentPath, setCurrentPath] = useState(window.location.pathname);
    const [currentUser, setCurrentUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);
    const [selectedPlanSubject, setSelectedPlanSubject] = useState('');

    // Check session on mount
    const checkAuth = async () => {
        try {
            const res = await axios.get('/api/auth/me');
            if (res.data && res.data.authenticated) {
                setCurrentUser(res.data.user);
            } else {
                setCurrentUser(null);
            }
        } catch (err) {
            console.error('Check auth error:', err);
            setCurrentUser(null);
        } finally {
            setAuthLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();

        const handlePopState = () => {
            setCurrentPath(window.location.pathname);
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    const navigate = (path) => {
        if (path.startsWith('/#')) {
            // Anchor scroll
            const anchor = path.substring(2);
            window.history.pushState({}, '', '/');
            setCurrentPath('/');
            setTimeout(() => {
                const el = document.getElementById(anchor);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 50);
            return;
        }

        window.history.pushState({}, '', path);
        setCurrentPath(path.split('?')[0]);
        window.scrollTo(0, 0);
    };

    const handleLogout = async () => {
        try {
            await axios.post('/api/auth/logout');
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            setCurrentUser(null);
            navigate('/login');
        }
    };

    const handleSelectPlan = (planKey) => {
        setSelectedPlanSubject(planKey);
    };

    // --- ROUTE SWITCHER ---

    // Show initial session loader for protected/auth routes on reload
    if (authLoading && currentPath !== '/' && !currentPath.startsWith('/#')) {
        return (
            <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center animate-pulse shadow-lg shadow-blue-600/25">
                        <Sparkles className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-500">Memverifikasi sesi MINDCLASS...</span>
                </div>
            </div>
        );
    }

    // 1. Login Page
    if (currentPath === '/login') {
        if (!authLoading && currentUser) {
            // Auto redirect if already logged in
            const dest = currentUser.role === 'student' ? '/student/learning' : '/teacher/dashboard';
            navigate(dest);
            return null;
        }
        return <Login onNavigate={navigate} onLoginSuccess={setCurrentUser} />;
    }

    // 2. Teacher Registration Page
    if (currentPath === '/register') {
        if (!authLoading && currentUser) {
            const dest = currentUser.role === 'student' ? '/student/learning' : '/teacher/dashboard';
            navigate(dest);
            return null;
        }
        return <RegisterTeacher onNavigate={navigate} onRegisterSuccess={setCurrentUser} />;
    }

    // 3. Forgot Password Page
    if (currentPath === '/forgot-password') {
        return <ForgotPassword onNavigate={navigate} />;
    }

    // 4. Reset Password Page
    if (currentPath === '/reset-password') {
        return <ResetPassword onNavigate={navigate} />;
    }

    // 5. User Profile Page (Protected)
    if (currentPath === '/profile') {
        if (!authLoading && !currentUser) {
            navigate('/login');
            return null;
        }
        return (
            <Profile
                currentUser={currentUser}
                onNavigate={navigate}
                onLogout={handleLogout}
                onUserUpdated={setCurrentUser}
            />
        );
    }

    // 6. Teacher Dashboard (RBAC Protected: Teacher Only)
    if (currentPath === '/teacher/dashboard') {
        if (!authLoading && !currentUser) {
            navigate('/login');
            return null;
        }
        if (!authLoading && currentUser?.role === 'student') {
            navigate('/student/learning');
            return null;
        }
        return (
            <TeacherDashboard
                currentUser={currentUser}
                onNavigate={navigate}
                onLogout={handleLogout}
            />
        );
    }

    // 7. Student Learning Interface & Adventure World (RBAC Protected: Student Only)
    if (currentPath === '/student/learning' || currentPath === '/student/adventure') {
        if (!authLoading && !currentUser) {
            navigate('/login');
            return null;
        }
        if (!authLoading && currentUser?.role === 'teacher') {
            navigate('/teacher/dashboard');
            return null;
        }
        return (
            <StudentLearning
                currentUser={currentUser}
                onNavigate={navigate}
                onLogout={handleLogout}
            />
        );
    }

    // 8. Default: Landing Page & Public Information (Feature 1 preserved 100%)
    return (
        <div className="min-h-screen flex flex-col font-sans antialiased text-slate-800 bg-[#F8FAFC]">
            <Navbar
                onSelectPlan={handleSelectPlan}
                onNavigate={navigate}
                currentUser={currentUser}
                onLogout={handleLogout}
            />

            <main className="flex-1">
                <Hero />
                <About />
                <Features />
                <HowItWorks />
                <Accessibility />
                <Pricing onSelectPlan={handleSelectPlan} />
                <Contact prefilledSubject={selectedPlanSubject} />
            </main>

            <Footer />
        </div>
    );
}
