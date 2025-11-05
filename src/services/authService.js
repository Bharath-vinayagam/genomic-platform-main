// src/services/authService.js
// Using Amplify v6 modular Auth API
import {
  signUp as amplifySignUp,
  confirmSignUp as amplifyConfirmSignUp,
  signIn as amplifySignIn,
  signOut as amplifySignOut,
  getCurrentUser as amplifyGetCurrentUser,
  fetchAuthSession,
  resetPassword as amplifyResetPassword,
  confirmResetPassword as amplifyConfirmResetPassword,
  changePassword as amplifyChangePassword,
} from 'aws-amplify/auth';
import { Hub } from 'aws-amplify/utils';

// Sign up new user
export const signUp = async (email, password, name = '') => {
  try {
    const username = email; // Use email as username
    const result = await amplifySignUp({
      username,
      password,
      options: {
        userAttributes: {
          email,
          name: name || email.split('@')[0],
        },
      },
    });
    return { success: true, user: { username } };
  } catch (error) {
    console.error('Error signing up:', error);
    return { success: false, error: error.message };
  }
};

// Confirm sign up (verify email)
export const confirmSignUp = async (email, confirmationCode) => {
  try {
    await amplifyConfirmSignUp({ username: email, confirmationCode });
    return { success: true };
  } catch (error) {
    console.error('Error confirming sign up:', error);
    return { success: false, error: error.message };
  }
};

// Sign in
export const signIn = async (email, password) => {
  try {
    const user = await amplifySignIn({ username: email, password });
    return { success: true, user };
  } catch (error) {
    console.error('Error signing in:', error);
    return { success: false, error: error.message };
  }
};

// Sign out
export const signOut = async () => {
  try {
    await amplifySignOut();
    return { success: true };
  } catch (error) {
    console.error('Error signing out:', error);
    return { success: false, error: error.message };
  }
};

// Get current authenticated user
export const getCurrentUser = async () => {
  try {
    const user = await amplifyGetCurrentUser();
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get current user session
export const getCurrentSession = async () => {
  try {
    const session = await fetchAuthSession();
    return { success: true, session };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Start password reset (sends code)
export const forgotPassword = async (email) => {
  try {
    await amplifyResetPassword({ username: email });
    return { success: true };
  } catch (error) {
    console.error('Error requesting password reset:', error);
    return { success: false, error: error.message };
  }
};

// Confirm password reset with code
export const resetPassword = async (email, code, newPassword) => {
  try {
    await amplifyConfirmResetPassword({
      username: email,
      confirmationCode: code,
      newPassword,
    });
    return { success: true };
  } catch (error) {
    console.error('Error resetting password:', error);
    return { success: false, error: error.message };
  }
};

// Listen to auth state changes
export const onAuthStateChange = (callback) => {
  return Hub.listen('auth', (data) => {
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

