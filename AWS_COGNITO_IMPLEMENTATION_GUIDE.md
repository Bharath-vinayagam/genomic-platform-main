# 🔐 AWS Cognito Implementation Guide

## Step-by-Step Guide to Replace Firebase Auth with AWS Cognito

---

## 📋 Prerequisites

- AWS Account with appropriate permissions
- Node.js and npm installed
- Your React project running locally
- AWS CLI installed (optional, for advanced setup)

---

## 🎯 Step 1: Create AWS Cognito User Pool

### 1.1. Go to AWS Console

1. Log in to [AWS Console](https://console.aws.amazon.com)
2. Search for "Cognito" in the services search bar
3. Click on **Amazon Cognito**

### 1.2. Create User Pool

1. Click **"Create user pool"** button
2. Choose **"Step through settings"** (not Quick create)

### 1.3. Configure Sign-in Options

**Step 1: Sign-in options**
- ✅ **Email** (check this)
- ✅ **Username** (optional, but recommended)
- Click **"Next"**

### 1.4. Configure Security Requirements

**Step 2: Configure security requirements**

- **Password policy:**
  - Minimum length: **8** characters
  - ✅ Require uppercase letters
  - ✅ Require lowercase letters
  - ✅ Require numbers
  - ✅ Require symbols
  - ✅ Expire passwords (optional, 90 days recommended)

- **Multi-factor authentication:**
  - Choose **"No MFA"** (or enable later if needed)
  
- **User account recovery:**
  - ✅ Email only (for password reset)

Click **"Next"**

### 1.5. Configure Sign-up Experience

**Step 3: Configure sign-up experience**

- **Allow self-registration:** ✅ **Enabled**
- **Cognito-assisted verification:** ✅ **Enabled**
- **Required attributes:**
  - ✅ **Email**
  - ✅ **Name** (optional, but useful)
- **Custom attributes:** Leave empty for now

Click **"Next"**

### 1.6. Configure Message Delivery

**Step 4: Configure message delivery**

- **Email provider:** Choose **"Send email with Cognito"** (for development)
  - For production, configure SES (Simple Email Service) later
- **Email subject:** Customize if desired
- **Email message:** Customize if desired

Click **"Next"**

### 1.7. Integrate Your App

**Step 5: Integrate your app**

- **User pool name:** `genomic-platform-users` (or your preferred name)
- **Use the Cognito Hosted UI:** ✅ **Enabled** (optional, for hosted sign-in page)
- **Domain name:** 
  - Choose a unique domain prefix (e.g., `genomic-platform-auth`)
  - Or use your own domain (requires domain verification)
- **Initial app client:**
  - **App client name:** `genomic-platform-web`
  - **App client type:** **Public client**
  - **Client secret:** ❌ **Don't generate client secret** (for web apps)

Click **"Next"**

### 1.8. Review and Create

**Step 6: Review and create**

- Review all settings
- Click **"Create user pool"**

### 1.9. Save Your Configuration

**Important:** After creation, save these details:

1. **User Pool ID:** `us-east-1_xxxxxxxxx` (found in User Pool overview)
2. **App Client ID:** `xxxxxxxxxxxxxxxxxxxxxxxxxx` (found in App integration tab)
3. **Region:** `us-east-1` (or your chosen region)

---

## 📦 Step 2: Install Required Packages

### 2.1. Install AWS Amplify (Recommended Approach)

```bash
npm install aws-amplify @aws-amplify/ui-react
```

**Why AWS Amplify?**
- Official AWS SDK for Cognito
- React components included
- Easy to integrate
- Well-maintained

### 2.2. Alternative: Install AWS SDK (If you prefer more control)

```bash
npm install @aws-sdk/client-cognito-identity-provider amazon-cognito-identity-js
```

---

## ⚙️ Step 3: Configure AWS Amplify in Your Project

### 3.1. Create Configuration File

Create a new file: `src/aws-config.js`

```javascript
// src/aws-config.js
const awsConfig = {
  Auth: {
    region: 'us-east-1', // Replace with your region
    userPoolId: 'us-east-1_xxxxxxxxx', // Replace with your User Pool ID
    userPoolWebClientId: 'xxxxxxxxxxxxxxxxxxxxxxxxxx', // Replace with your App Client ID
    authenticationFlowType: 'USER_SRP_AUTH', // Recommended for security
  },
};

export default awsConfig;
```

### 3.2. Update `src/index.js`

```javascript
// src/index.js
import React from "react";
import { createRoot } from "react-dom/client";
import { Amplify } from 'aws-amplify';
import awsConfig from './aws-config';
import "./index.css";
import App from "./App";

// Configure Amplify
Amplify.configure(awsConfig);

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
```

---

## 🔄 Step 4: Update Authentication Code

### 4.1. Create New Auth Service File

Create `src/services/authService.js`:

```javascript
// src/services/authService.js
import { Auth } from 'aws-amplify';

// Sign up new user
export const signUp = async (email, password, name = '') => {
  try {
    const username = email; // Use email as username
    const result = await Auth.signUp({
      username,
      password,
      attributes: {
        email,
        name: name || email.split('@')[0], // Use email prefix if name not provided
      },
    });
    return { success: true, user: result.user };
  } catch (error) {
    console.error('Error signing up:', error);
    return { success: false, error: error.message };
  }
};

// Confirm sign up (verify email)
export const confirmSignUp = async (email, confirmationCode) => {
  try {
    await Auth.confirmSignUp(email, confirmationCode);
    return { success: true };
  } catch (error) {
    console.error('Error confirming sign up:', error);
    return { success: false, error: error.message };
  }
};

// Sign in
export const signIn = async (email, password) => {
  try {
    const user = await Auth.signIn(email, password);
    return { success: true, user };
  } catch (error) {
    console.error('Error signing in:', error);
    return { success: false, error: error.message };
  }
};

// Sign out
export const signOut = async () => {
  try {
    await Auth.signOut();
    return { success: true };
  } catch (error) {
    console.error('Error signing out:', error);
    return { success: false, error: error.message };
  }
};

// Get current authenticated user
export const getCurrentUser = async () => {
  try {
    const user = await Auth.currentAuthenticatedUser();
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get current user session
export const getCurrentSession = async () => {
  try {
    const session = await Auth.currentSession();
    return { success: true, session };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Forgot password
export const forgotPassword = async (email) => {
  try {
    await Auth.forgotPassword(email);
    return { success: true };
  } catch (error) {
    console.error('Error requesting password reset:', error);
    return { success: false, error: error.message };
  }
};

// Reset password
export const resetPassword = async (email, code, newPassword) => {
  try {
    await Auth.forgotPasswordSubmit(email, code, newPassword);
    return { success: true };
  } catch (error) {
    console.error('Error resetting password:', error);
    return { success: false, error: error.message };
  }
};

// Change password
export const changePassword = async (oldPassword, newPassword) => {
  try {
    const user = await Auth.currentAuthenticatedUser();
    await Auth.changePassword(user, oldPassword, newPassword);
    return { success: true };
  } catch (error) {
    console.error('Error changing password:', error);
    return { success: false, error: error.message };
  }
};

// Listen to auth state changes
export const onAuthStateChange = (callback) => {
  return Auth.Hub.listen('auth', (data) => {
    switch (data.payload.event) {
      case 'signIn':
        callback({ type: 'signIn', user: data.payload.data });
        break;
      case 'signOut':
        callback({ type: 'signOut' });
        break;
      case 'tokenRefresh':
        callback({ type: 'tokenRefresh', user: data.payload.data });
        break;
      default:
        break;
    }
  });
};
```

---

## 🔧 Step 5: Update AuthPage Component

### 5.1. Update `src/components/AuthPage.jsx`

Replace the Firebase imports with Cognito:

```javascript
// src/components/AuthPage.jsx
import React, { useState, useEffect } from "react";
import {
  signUp,
  signIn,
  confirmSignUp,
  forgotPassword,
  resetPassword,
  onAuthStateChange,
} from "../services/authService";
import { useNavigate } from "react-router-dom";
import { getUserRole } from "../services/dbService"; // We'll create this next

export default function AuthPage() {
  const [mode, setMode] = useState("signin"); // signin, signup, confirm, forgot
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmationCode, setConfirmationCode] = useState("");
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState("");
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const navigate = useNavigate();

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (authData) => {
      if (authData.type === 'signIn') {
        // Get user role from DynamoDB (or Firestore if still using it)
        const role = await getUserRole(authData.user.username);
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
        const role = await getUserRole(result.user.username);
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
      setNeedsConfirmation(true);
      setMode("confirm");
    } else {
      // Handle specific error messages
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
      setEmail("");
      setPassword("");
      setConfirmationCode("");
      setNeedsConfirmation(false);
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
      // Navigation handled by auth state change listener
      setMessage("✅ Sign in successful!");
    } else {
      let errorMessage = "Sign in failed";
      if (result.error.includes("UserNotConfirmedException")) {
        errorMessage = "❌ Please verify your email first. Check your inbox for the verification code.";
        setNeedsConfirmation(true);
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
          <div
            className={`text-center mt-3 text-sm p-3 rounded ${
              message.startsWith("✅")
                ? "bg-green-900/30 text-green-300 border border-green-700"
                : "bg-red-900/30 text-red-300 border border-red-700"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
```

---

## 🔄 Step 6: Update App.jsx

Update `src/App.jsx` to use Cognito:

```javascript
// src/App.jsx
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

  // Loading screen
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

  // Routing logic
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
```

---

## 💾 Step 7: Update Database Service (For User Roles)

Create `src/services/dbService.js`:

```javascript
// src/services/dbService.js
// This will eventually use DynamoDB, but for now we can keep using Firestore
// or migrate to DynamoDB later

import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase"; // Keep using Firestore for now, or replace with DynamoDB

export async function getUserRole(username) {
  try {
    // For now, using Firestore
    // Later, replace with DynamoDB
    const userRef = doc(db, "users", username);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      return userSnap.data().role || "user";
    }
    
    // Create user record if doesn't exist
    await setDoc(userRef, {
      email: username,
      role: "user",
      createdAt: new Date(),
    });
    
    return "user";
  } catch (error) {
    console.error("Error getting user role:", error);
    return "user"; // Default to user
  }
}

export async function createUserRecord(username, email, role = "user") {
  try {
    const userRef = doc(db, "users", username);
    await setDoc(userRef, {
      email,
      role,
      createdAt: new Date(),
    });
    return { success: true };
  } catch (error) {
    console.error("Error creating user record:", error);
    return { success: false, error: error.message };
  }
}
```

---

## 🔄 Step 8: Update UserDashboard Logout

Update `src/components/UserDashboard.jsx`:

Find the logout function and update it:

```javascript
// In UserDashboard.jsx, update the handleLogout function
import { signOut } from "../services/authService";

const handleLogout = async () => {
  await signOut();
  window.location.reload();
};
```

---

## ✅ Step 9: Test the Implementation

### 9.1. Test Sign Up

1. Start your development server: `npm start`
2. Go to sign up page
3. Enter email, name, and password
4. Check email for verification code
5. Enter verification code
6. Should redirect to user dashboard

### 9.2. Test Sign In

1. Sign out
2. Sign in with created credentials
3. Should redirect to dashboard

### 9.3. Test Password Reset

1. Click "Forgot Password"
2. Enter email
3. Check email for reset code
4. Enter code and new password
5. Sign in with new password

---

## 🔧 Step 10: Environment Variables (Optional)

Create `.env` file:

```env
REACT_APP_AWS_REGION=us-east-1
REACT_APP_COGNITO_USER_POOL_ID=us-east-1_xxxxxxxxx
REACT_APP_COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
```

Update `src/aws-config.js`:

```javascript
// src/aws-config.js
const awsConfig = {
  Auth: {
    region: process.env.REACT_APP_AWS_REGION || 'us-east-1',
    userPoolId: process.env.REACT_APP_COGNITO_USER_POOL_ID,
    userPoolWebClientId: process.env.REACT_APP_COGNITO_CLIENT_ID,
    authenticationFlowType: 'USER_SRP_AUTH',
  },
};

export default awsConfig;
```

Add to `.gitignore`:

```
.env
.env.local
.env.production
```

---

## 🐛 Troubleshooting

### Issue: "User is not authorized to perform: cognito-idp:SignUp"

**Solution:** Check IAM permissions for your Cognito User Pool. Make sure unauthenticated users can sign up.

### Issue: Email not received

**Solution:** 
- Check spam folder
- Verify email address in Cognito console
- Check SES (if using custom email)
- For development, use Cognito's built-in email

### Issue: "Invalid username format"

**Solution:** Make sure you're using email as username. Update the signUp function if needed.

### Issue: "User does not exist"

**Solution:** 
- Make sure user is confirmed (verified email)
- Check if user exists in Cognito console
- Verify username/email format

### Issue: CORS errors

**Solution:** 
- Cognito handles CORS automatically
- Check if you're using correct region
- Verify User Pool ID and Client ID

---

## 📝 Checklist

- [ ] Created Cognito User Pool
- [ ] Saved User Pool ID and Client ID
- [ ] Installed AWS Amplify packages
- [ ] Created `aws-config.js` file
- [ ] Updated `index.js` to configure Amplify
- [ ] Created `authService.js` with all auth functions
- [ ] Updated `AuthPage.jsx` component
- [ ] Updated `App.jsx` to use Cognito
- [ ] Updated `UserDashboard.jsx` logout
- [ ] Created `dbService.js` for user roles
- [ ] Tested sign up flow
- [ ] Tested sign in flow
- [ ] Tested password reset
- [ ] Set up environment variables (optional)

---

## 🎉 Success!

You've successfully implemented AWS Cognito! Your authentication is now using AWS instead of Firebase.

**Next Steps:**
1. Migrate existing users (if any) from Firebase to Cognito
2. Set up DynamoDB to replace Firestore (optional)
3. Configure SES for custom email (optional)
4. Add MFA for enhanced security (optional)

---

## 📚 Additional Resources

- [AWS Amplify Documentation](https://docs.amplify.aws/lib/auth/getting-started/q/platform/js/)
- [AWS Cognito Documentation](https://docs.aws.amazon.com/cognito/)
- [AWS Amplify Auth API Reference](https://docs.amplify.aws/lib/auth/authz/q/platform/js/)

