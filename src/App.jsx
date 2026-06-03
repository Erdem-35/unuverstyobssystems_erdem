import React, { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import StudentDashboard from './pages/Dashboard/StudentDashboard';
import AcademicianDashboard from './pages/Dashboard/AcademicianDashboard';
import Courses from './pages/Dashboard/Courses';
import Grades from './pages/Dashboard/Grades';

// Lazy-loaded new modules
const AdminDashboard = lazy(() => import('./pages/Dashboard/AdminDashboard'));
const LmsDashboard = lazy(() => import('./pages/Dashboard/LmsDashboard'));
const CampusDashboard = lazy(() => import('./pages/Dashboard/CampusDashboard'));

// Loading fallback
const PageLoader = () => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '50vh', gap: '12px' }}>
    <div style={{ width: 24, height: 24, border: '3px solid var(--border-color)', borderTopColor: 'var(--accent-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    <span style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>Yükleniyor...</span>
  </div>
);

// Protected Route
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  return children;
};

// Dynamic Dashboard based on role
const DashboardIndex = () => {
  const { user } = useAuth();
  if (!user) return null;
  if (user.role === 'ADMIN') return <Suspense fallback={<PageLoader />}><AdminDashboard /></Suspense>;
  if (user.role === 'ACADEMICIAN') return <AcademicianDashboard />;
  return <StudentDashboard />;
};

function AppContent() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<DashboardIndex />} />
          <Route path="courses" element={<Courses />} />
          <Route path="grades" element={<Grades />} />
          <Route path="lms" element={<Suspense fallback={<PageLoader />}><LmsDashboard /></Suspense>} />
          <Route path="campus" element={<Suspense fallback={<PageLoader />}><CampusDashboard /></Suspense>} />
          <Route path="admin" element={<Suspense fallback={<PageLoader />}><AdminDashboard /></Suspense>} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
