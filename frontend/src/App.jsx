import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import PasswordChecker from "./pages/PasswordChecker";
import Register from "./pages/Register";
import ScanHistory from "./pages/ScanHistory";
import TextAnalyzer from "./pages/TextAnalyzer";
import UrlAnalyzer from "./pages/UrlAnalyzer";

function App() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("accessToken"))
  );

  function handleLogout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("username");
    setIsAuthenticated(false);
    navigate("/login");
  }

  function ProtectedRoute({ children }) {
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    return <AppLayout onLogout={handleLogout}>{children}</AppLayout>;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Landing />}
      />

      <Route
        path="/login"
        element={<Login setIsAuthenticated={setIsAuthenticated} />}
      />

      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/url-analyzer"
        element={
          <ProtectedRoute>
            <UrlAnalyzer />
          </ProtectedRoute>
        }
      />

      <Route
        path="/text-analyzer"
        element={
          <ProtectedRoute>
            <TextAnalyzer />
          </ProtectedRoute>
        }
      />

      <Route
        path="/password-checker"
        element={
          <ProtectedRoute>
            <PasswordChecker />
          </ProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <ScanHistory />
          </ProtectedRoute>
        }
      />

      <Route path="/scan-history" element={<Navigate to="/history" replace />} />

      <Route
        path="*"
        element={<Navigate to={isAuthenticated ? "/dashboard" : "/"} replace />}
      />
    </Routes>
  );
}

export default App;