import { Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './store/useStore';
import { Navbar } from './components/layout/Navbar';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import SubmitPage from './pages/SubmitPage';
import MyReportsPage from './pages/MyReportsPage';
import MapPage from './pages/MapPage';
import AdminPage from './pages/AdminPage';

function ProtectedRoute({ children, requireAdmin }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" />;
  if (requireAdmin && user.role !== 'admin') return <Navigate to="/" />;
  return children;
}

function AppRoutes() {
  const { user } = useApp();

  return (
    <div className="min-h-screen bg-gray-50">
      {user && <Navbar />}
      <Routes>
        <Route path="/login" element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/'} /> : <LoginPage />} />
        <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="/submit" element={<ProtectedRoute><SubmitPage /></ProtectedRoute>} />
        <Route path="/my-reports" element={<ProtectedRoute><MyReportsPage /></ProtectedRoute>} />
        <Route path="/map" element={<ProtectedRoute><MapPage /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminPage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}