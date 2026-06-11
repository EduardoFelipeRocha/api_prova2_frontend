import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import ResourcePage from './pages/ResourcePage';
import UsersPage from './pages/UsersPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="cars" element={<ResourcePage resourceKey="cars" />} />
          <Route path="motorcycles" element={<ResourcePage resourceKey="motorcycles" />} />
          <Route path="clothing-brands" element={<ResourcePage resourceKey="clothing-brands" />} />
          <Route element={<ProtectedRoute requireAdmin />}>
            <Route path="users" element={<UsersPage />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
