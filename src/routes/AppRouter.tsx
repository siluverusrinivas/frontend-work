import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import {
  clearAuthSession,
  getAuthUser,
  hasAuthTokens,
} from "../api/auth.storage";
import "../App.css";
import LoginForm from "../features/auth/components/LoginForm";
import RegisterForm from "../features/auth/components/Register";
import DashboardPage from "../features/dashboard/pages/DashboardPage";

const AuthPage = () => {
  const [showRegister, setShowRegister] = useState(false);
  const navigate = useNavigate();

  if (hasAuthTokens()) {
    return <Navigate to="/dashboard" replace />;
  }
  clearAuthSession();

  return (
    <main className="auth-page">
      {showRegister ? (
        <RegisterForm onShowLogin={() => setShowRegister(false)} />
      ) : (
        <LoginForm
          onLoginSuccess={() => navigate("/dashboard", { replace: true })}
          onShowRegister={() => setShowRegister(true)}
        />
      )}
    </main>
  );
};

const ProtectedDashboard = () => {
  const navigate = useNavigate();
  const user = getAuthUser();

  if (!hasAuthTokens()) {
    clearAuthSession();
    return <Navigate to="/" replace />;
  }

  return (
    <DashboardPage
      onLogout={() => {
        clearAuthSession();
        navigate("/", { replace: true });
      }}
      user={user}
    />
  );
};

const AppRouter = () => (
  <Routes>
    <Route element={<AuthPage />} path="/" />
    <Route element={<ProtectedDashboard />} path="/dashboard" />
    <Route element={<Navigate to="/" replace />} path="*" />
  </Routes>
);

export default AppRouter;
