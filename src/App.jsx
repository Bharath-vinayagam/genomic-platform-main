import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import AuthPage from "./components/AuthPage";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import { getCurrentUser, onAuthStateChange } from "./services/authService";
import { getUserRole } from "./services/dbService";

export default function App() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check initial auth state
    checkAuth();

    // Listen to auth state changes
    const unsubscribe = onAuthStateChange(async (authData) => {
      if (authData.type === 'signIn') {
        await loadUser(authData.user);
      } else if (authData.type === 'signOut') {
        setUser(null);
        setRole(null);
      }
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const checkAuth = async () => {
    try {
      const result = await getCurrentUser();
      if (result.success) {
        await loadUser(result.user);
      } else {
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
    }
  };

  const loadUser = async (cognitoUser) => {
    try {
      const username = cognitoUser.username || cognitoUser.attributes?.email;
      const userRole = await getUserRole(username);
      
      setUser({
        username,
        email: cognitoUser.attributes?.email || username,
        attributes: cognitoUser.attributes,
      });
      setRole(userRole);
    } catch (error) {
      console.error("Error loading user:", error);
      setUser({
        username: cognitoUser.username,
        email: cognitoUser.attributes?.email || cognitoUser.username,
      });
      setRole("user");
    } finally {
      setLoading(false);
    }
  };

  // 🧬 Loading screen (sleek animation)
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-950 to-slate-900 text-slate-200">
        <div className="flex items-center space-x-2 animate-pulse">
          <span className="text-3xl">🧬</span>
          <h1 className="text-2xl font-semibold tracking-wide">
            Loading Genomic Platform...
          </h1>
        </div>
        <p className="mt-2 text-slate-400 text-sm">
          Verifying your account and role, please wait.
        </p>
      </div>
    );
  }

  // 🧭 Routing logic
  return (
    <Router>
      <Routes>
        {/* Unauthenticated users */}
        {!user && <Route path="/*" element={<AuthPage />} />}

        {/* Admin */}
        {user && role === "admin" && (
          <>
            <Route path="/admin/*" element={<AdminDashboard />} />
            <Route path="/*" element={<Navigate to="/admin" replace />} />
          </>
        )}

        {/* Normal User */}
        {user && role === "user" && (
          <>
            <Route path="/user/*" element={<UserDashboard />} />
            <Route path="/*" element={<Navigate to="/user" replace />} />
          </>
        )}

        {/* Catch-all fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
