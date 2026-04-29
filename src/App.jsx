import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { RoleProvider } from './context/RoleContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Resources from './pages/Resources';
import Sessions from './pages/Sessions';
import Groups from './pages/Groups';
import AdminDashboard from './pages/AdminDashboard';
import ResourceDetail from './pages/ResourceDetail';
import Consultation from './pages/Consultation';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function AdminRoute({ children }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/admin-login" replace />;
  if (user?.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

function AuthRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/" replace /> : children;
}

function AppLayout() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <ScrollToTop />
      {isAuthenticated && <Navbar />}
      <Routes>
        {/* Public auth routes */}
        <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
        <Route path="/admin-login" element={<AuthRoute><AdminLogin /></AuthRoute>} />

        {/* Protected routes */}
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/resources" element={<ProtectedRoute><Resources /></ProtectedRoute>} />
        <Route path="/resources/:id" element={<ProtectedRoute><ResourceDetail /></ProtectedRoute>} />
        <Route path="/sessions" element={<ProtectedRoute><Sessions /></ProtectedRoute>} />
        <Route path="/consultation/:sessionId" element={<ProtectedRoute><Consultation /></ProtectedRoute>} />
        <Route path="/groups" element={<ProtectedRoute><Groups /></ProtectedRoute>} />
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      </Routes>
      {isAuthenticated && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <RoleProvider>
        <Router>
          <AppLayout />
        </Router>
      </RoleProvider>
    </AuthProvider>
  );
}
