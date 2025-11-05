import React, { useState, useEffect } from "react";
import {
  signUp,
  signIn,
  confirmSignUp,
  forgotPassword,
  resetPassword,
  onAuthStateChange,
} from "../services/authService";
import { getUserRole } from "../services/dbService";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [mode, setMode] = useState("signin"); // signin, signup, confirm, reset
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmationCode, setConfirmationCode] = useState("");
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (authData) => {
      if (authData.type === 'signIn') {
        const username = authData.user.username || authData.user.attributes?.email;
        const role = await getUserRole(username);
        if (role === "admin") {
          navigate("/admin");
        } else {
          navigate("/user");
        }
      }
    });

    // Check if user is already authenticated
    checkAuthStatus();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [navigate]);

  const checkAuthStatus = async () => {
    try {
      const { getCurrentUser } = await import("../services/authService");
      const result = await getCurrentUser();
      if (result.success) {
        const username = result.user.username || result.user.attributes?.email;
        const role = await getUserRole(username);
        if (role === "admin") {
          navigate("/admin");
        } else {
          navigate("/user");
        }
      }
    } catch (error) {
      // User not authenticated, stay on auth page
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setMessage("");

    if (!email || !password) {
      setMessage("Please enter both email and password");
      setProcessing(false);
      return;
    }

    if (password.length < 8) {
      setMessage("❌ Password must be at least 8 characters long");
      setProcessing(false);
      return;
    }

    const result = await signUp(email, password, name);

    if (result.success) {
      setMessage("✅ Account created! Please check your email for verification code.");
      setMode("confirm");
    } else {
      let errorMessage = "Signup failed";
      if (result.error.includes("UsernameExistsException")) {
        errorMessage = "❌ This email is already registered. Please sign in instead.";
      } else if (result.error.includes("InvalidPasswordException")) {
        errorMessage = "❌ Password does not meet requirements. Please use uppercase, lowercase, numbers, and symbols.";
      } else if (result.error.includes("InvalidParameterException")) {
        errorMessage = "❌ Invalid email address. Please enter a valid email.";
      } else {
        errorMessage = `❌ ${result.error}`;
      }
      setMessage(errorMessage);
    }

    setProcessing(false);
  };

  const handleConfirmSignUp = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setMessage("");

    if (!confirmationCode) {
      setMessage("Please enter the verification code");
      setProcessing(false);
      return;
    }

    const result = await confirmSignUp(email, confirmationCode);

    if (result.success) {
      setMessage("✅ Email verified! You can now sign in.");
      setMode("signin");
      setConfirmationCode("");
    } else {
      if (result.error.includes("CodeMismatchException")) {
        setMessage("❌ Invalid verification code. Please check and try again.");
      } else if (result.error.includes("ExpiredCodeException")) {
        setMessage("❌ Verification code has expired. Please request a new one.");
      } else {
        setMessage(`❌ ${result.error}`);
      }
    }

    setProcessing(false);
  };

  const handleSignin = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setMessage("");

    if (!email || !password) {
      setMessage("Please enter both email and password");
      setProcessing(false);
      return;
    }

    const result = await signIn(email, password);

    if (result.success) {
      setMessage("✅ Sign in successful!");
      // Navigation handled by auth state change listener
    } else {
      let errorMessage = "Sign in failed";
      if (result.error.includes("UserNotConfirmedException")) {
        errorMessage = "❌ Please verify your email first. Check your inbox for the verification code.";
        setMode("confirm");
      } else if (result.error.includes("NotAuthorizedException")) {
        errorMessage = "❌ Incorrect email or password. Please try again.";
      } else if (result.error.includes("UserNotFoundException")) {
        errorMessage = "❌ User not found. Please sign up first.";
      } else {
        errorMessage = `❌ ${result.error}`;
      }
      setMessage(errorMessage);
    }

    setProcessing(false);
  };

  const handleReset = async () => {
    if (!email) {
      setMessage("Please enter your email to reset password.");
      return;
    }

    setProcessing(true);
    const result = await forgotPassword(email);

    if (result.success) {
      setMessage("📩 Password reset code sent to your email.");
      setMode("reset");
    } else {
      setMessage(result.error || "Failed to send reset email.");
    }

    setProcessing(false);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!confirmationCode || !password) {
      setMessage("Please enter code and new password");
      return;
    }

    setProcessing(true);
    const result = await resetPassword(email, confirmationCode, password);

    if (result.success) {
      setMessage("✅ Password reset successful! You can now sign in.");
      setMode("signin");
      setConfirmationCode("");
      setPassword("");
    } else {
      setMessage(result.error || "Failed to reset password.");
    }

    setProcessing(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
      <div className="bg-slate-900 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          {mode === "signin"
            ? "Sign In"
            : mode === "signup"
            ? "Sign Up"
            : mode === "confirm"
            ? "Verify Email"
            : "Reset Password"}
        </h1>

        {/* Sign Up Form */}
        {mode === "signup" && (
          <form onSubmit={handleSignup}>
            <input
              type="text"
              className="w-full mb-3 p-2 rounded bg-slate-800 border border-slate-700"
              placeholder="Name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              className="w-full mb-3 p-2 rounded bg-slate-800 border border-slate-700"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              className="w-full mb-3 p-2 rounded bg-slate-800 border border-slate-700"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="submit"
              disabled={processing}
              className="w-full py-2 bg-indigo-600 rounded hover:bg-indigo-700 disabled:opacity-50"
            >
              {processing ? "Processing..." : "Sign Up"}
            </button>
          </form>
        )}

        {/* Email Confirmation Form */}
        {mode === "confirm" && (
          <form onSubmit={handleConfirmSignUp}>
            <input
              type="email"
              className="w-full mb-3 p-2 rounded bg-slate-800 border border-slate-700"
              placeholder="Email"
              value={email}
              disabled
            />
            <input
              type="text"
              className="w-full mb-3 p-2 rounded bg-slate-800 border border-slate-700"
              placeholder="Verification Code"
              value={confirmationCode}
              onChange={(e) => setConfirmationCode(e.target.value)}
              required
            />
            <button
              type="submit"
              disabled={processing}
              className="w-full py-2 bg-indigo-600 rounded hover:bg-indigo-700 disabled:opacity-50"
            >
              {processing ? "Verifying..." : "Verify Email"}
            </button>
          </form>
        )}

        {/* Sign In Form */}
        {mode === "signin" && (
          <form onSubmit={handleSignin}>
            <input
              type="email"
              className="w-full mb-3 p-2 rounded bg-slate-800 border border-slate-700"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              className="w-full mb-3 p-2 rounded bg-slate-800 border border-slate-700"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="submit"
              disabled={processing}
              className="w-full py-2 bg-indigo-600 rounded hover:bg-indigo-700 disabled:opacity-50"
            >
              {processing ? "Processing..." : "Sign In"}
            </button>
          </form>
        )}

        {/* Reset Password Form */}
        {mode === "reset" && (
          <form onSubmit={handleResetPassword}>
            <input
              type="email"
              className="w-full mb-3 p-2 rounded bg-slate-800 border border-slate-700"
              placeholder="Email"
              value={email}
              disabled
            />
            <input
              type="text"
              className="w-full mb-3 p-2 rounded bg-slate-800 border border-slate-700"
              placeholder="Reset Code"
              value={confirmationCode}
              onChange={(e) => setConfirmationCode(e.target.value)}
              required
            />
            <input
              type="password"
              className="w-full mb-3 p-2 rounded bg-slate-800 border border-slate-700"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="submit"
              disabled={processing}
              className="w-full py-2 bg-indigo-600 rounded hover:bg-indigo-700 disabled:opacity-50"
            >
              {processing ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        {/* Forgot Password Link */}
        {mode === "signin" && (
          <button
            onClick={handleReset}
            className="w-full text-sm text-indigo-400 mt-3 hover:underline"
          >
            Forgot Password?
          </button>
        )}

        {/* Mode Switcher */}
        <p className="text-center mt-4 text-sm text-slate-400">
          {mode === "signin" ? (
            <>
              Don't have an account?{" "}
              <button
                onClick={() => {
                  setMode("signup");
                  setMessage("");
                }}
                className="text-indigo-400 hover:underline"
              >
                Sign Up
              </button>
            </>
          ) : mode === "signup" ? (
            <>
              Already have an account?{" "}
              <button
                onClick={() => {
                  setMode("signin");
                  setMessage("");
                }}
                className="text-indigo-400 hover:underline"
              >
                Sign In
              </button>
            </>
          ) : mode === "confirm" ? (
            <>
              Need to sign in?{" "}
              <button
                onClick={() => {
                  setMode("signin");
                  setMessage("");
                }}
                className="text-indigo-400 hover:underline"
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              Remember your password?{" "}
              <button
                onClick={() => {
                  setMode("signin");
                  setMessage("");
                }}
                className="text-indigo-400 hover:underline"
              >
                Sign In
              </button>
            </>
          )}
        </p>

        {message && (
          <div className={`text-center mt-3 text-sm p-3 rounded ${
            message.startsWith("✅") 
              ? "bg-green-900/30 text-green-300 border border-green-700" 
              : "bg-red-900/30 text-red-300 border border-red-700"
          }`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
// src/components/AuthPage.jsx