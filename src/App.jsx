import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import HomePage from './pages/HomePage';
import StudentRegistrationPage from './pages/StudentRegistrationPage';
import StudentCaseLookupPage from './pages/StudentCaseLookupPage';
import PublicQrPage from './pages/PublicQrPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminCasesPage from './pages/AdminCasesPage';
import AdminCaseDetailPage from './pages/AdminCaseDetailPage';
import AdminLoginPage from './pages/AdminLoginPage';
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/registro" element={<StudentRegistrationPage />} />
        <Route path="/consulta" element={<StudentCaseLookupPage />} />
        <Route path="/qr" element={<PublicQrPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="casos" element={<AdminCasesPage />} />
          <Route path="casos/:id" element={<AdminCaseDetailPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
