import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import ResetPasswordPage from './components/auth/ResetPasswordPage';
import Layout from './components/Layout';
import DashboardPage from './components/dashboard/DashboardPage';
import ChatPage from './components/chat/ChatPage';
import DatasetsPage from './components/datasets/DatasetsPage';
import ReportsPage from './components/reports/ReportsPage';
import InsightsPage from './components/insights/InsightsPage';
import AgentsPage from './components/agents/AgentsPage';
import SQLPage from './components/sql/SQLPage';
import AdminPage from './components/admin/AdminPage';
import ProfilePage from './components/profile/ProfilePage';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth routes — always accessible */}
        <Route
          path="/login"
          element={
            isAuthenticated
              ? <Navigate to="/dashboard" replace />
              : <LoginPage onLogin={() => setIsAuthenticated(true)} />
          }
        />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* Protected app routes */}
        {isAuthenticated ? (
          <Route
            path="/"
            element={<Layout onLogout={() => setIsAuthenticated(false)} />}
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="chat" element={<ChatPage />} />
            <Route path="datasets" element={<DatasetsPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="insights" element={<InsightsPage />} />
            <Route path="agents" element={<AgentsPage />} />
            <Route path="sql" element={<SQLPage />} />
            <Route path="admin" element={<AdminPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </BrowserRouter>
  );
}
