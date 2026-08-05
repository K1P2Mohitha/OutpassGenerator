import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';

import { LandingPage } from './pages/LandingPage';
import { StudentLogin } from './pages/StudentLogin';
import { AdminLogin } from './pages/AdminLogin';
import { StudentDashboard } from './pages/StudentDashboard';
import { RequestOutpass } from './pages/RequestOutpass';
import { RequestHistory } from './pages/RequestHistory';
import { AdminDashboard } from './pages/AdminDashboard';
import { SecurityDashboard } from './pages/SecurityDashboard';

export function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/student-login" element={<StudentLogin />} />
              <Route path="/admin-login" element={<AdminLogin />} />

              {/* Protected Student Routes */}
              <Route
                path="/student-dashboard"
                element={
                  <ProtectedRoute allowedRoles={['STUDENT']}>
                    <StudentDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/request-outpass"
                element={
                  <ProtectedRoute allowedRoles={['STUDENT']}>
                    <RequestOutpass />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/request-history"
                element={
                  <ProtectedRoute allowedRoles={['STUDENT']}>
                    <RequestHistory />
                  </ProtectedRoute>
                }
              />

              {/* Protected Admin / Warden Routes */}
              <Route
                path="/admin-dashboard"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Protected Security Gate Routes */}
              <Route
                path="/security-dashboard"
                element={
                  <ProtectedRoute allowedRoles={['SECURITY']}>
                    <SecurityDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
