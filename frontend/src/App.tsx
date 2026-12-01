import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { Toast } from './components/common/Toast';

import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';

import { StudentDashboard } from './pages/student/StudentDashboard';
import { ReportWizardPage } from './pages/student/ReportWizardPage';
import { MyReportsPage } from './pages/student/MyReportsPage';
import { ReportDetailPage } from './pages/student/ReportDetailPage';
import { NotificationsPage } from './pages/student/NotificationsPage';

import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ComplaintsManager } from './pages/admin/ComplaintsManager';
import { CampusMapPage } from './pages/admin/CampusMapPage';
import { DepartmentsPage } from './pages/admin/DepartmentsPage';
import { StaffManagerPage } from './pages/admin/StaffManagerPage';
import { UsersManagerPage } from './pages/admin/UsersManagerPage';
import { AnalyticsPage } from './pages/admin/AnalyticsPage';
import { AIModelPage } from './pages/admin/AIModelPage';

import { MaintenanceDashboard } from './pages/maintenance/MaintenanceDashboard';

const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles?: string[] }> = ({
  children,
  allowedRoles
}) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-400 text-xs">
        Authenticating session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'admin') return <Navigate to="/admin" replace />;
    if (user.role === 'maintenance') return <Navigate to="/maintenance" replace />;
    return <Navigate to="/student" replace />;
  }

  return <>{children}</>;
};

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <div className="flex-1 flex">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
      <Toast />
    </div>
  );
};

export const AppContent: React.FC = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<><Navbar /><LandingPage /><Toast /></>} />
      <Route path="/login" element={<><Navbar /><LoginPage /><Toast /></>} />
      <Route path="/register" element={<><Navbar /><RegisterPage /><Toast /></>} />

      {/* Student Protected Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <DashboardLayout>
              <StudentDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/report"
        element={
          <ProtectedRoute allowedRoles={['student', 'admin']}>
            <DashboardLayout>
              <ReportWizardPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/reports"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <DashboardLayout>
              <MyReportsPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/reports/:id"
        element={
          <ProtectedRoute allowedRoles={['student', 'admin', 'maintenance']}>
            <DashboardLayout>
              <ReportDetailPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/reports/:id"
        element={
          <ProtectedRoute allowedRoles={['student', 'admin', 'maintenance']}>
            <DashboardLayout>
              <ReportDetailPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/notifications"
        element={
          <ProtectedRoute allowedRoles={['student', 'admin', 'maintenance']}>
            <DashboardLayout>
              <NotificationsPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin Protected Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout>
              <AdminDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/complaints"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout>
              <ComplaintsManager />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/map"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout>
              <CampusMapPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/departments"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout>
              <DepartmentsPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/staff"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout>
              <StaffManagerPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout>
              <UsersManagerPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/analytics"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout>
              <AnalyticsPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/ai-model"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout>
              <AIModelPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* Maintenance Protected Routes */}
      <Route
        path="/maintenance"
        element={
          <ProtectedRoute allowedRoles={['maintenance', 'admin']}>
            <DashboardLayout>
              <MaintenanceDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/maintenance/in-progress"
        element={
          <ProtectedRoute allowedRoles={['maintenance', 'admin']}>
            <DashboardLayout>
              <MaintenanceDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/maintenance/completed"
        element={
          <ProtectedRoute allowedRoles={['maintenance', 'admin']}>
            <DashboardLayout>
              <MaintenanceDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SocketProvider>
          <AppContent />
        </SocketProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}