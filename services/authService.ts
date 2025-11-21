
import { LS_USERS_KEY, LS_LOGGED_IN_USER_KEY } from '../constants';
import type { User } from '../types';

// Utility to get all users from localStorage
const getAllUsers = (): User[] => {
  const usersJson = localStorage.getItem(LS_USERS_KEY);
  return usersJson ? JSON.parse(usersJson) : [];
};

// Utility to save all users to localStorage
const saveAllUsers = (users: User[]) => {
  localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
};

// Register a new user
export const register = (newUser: Omit<User, 'nisn'> & { nisn: string }): { success: boolean, message?: string } => {
  const users = getAllUsers();
  
  if (users.some(user => user.nisn === newUser.nisn)) {
    return { success: false, message: 'NISN sudah terdaftar.' };
  }
  
  users.push(newUser);
  saveAllUsers(users);
  return { success: true };
};

// Login a user
export const login = (fullName: string, nisn: string, password: string): User | null => {
  const users = getAllUsers();
  const foundUser = users.find(
    user => user.fullName === fullName && user.nisn === nisn && user.password === password
  );

  if (foundUser) {
    // Don't store the password in the session for security
    const { password, ...userToSave } = foundUser;
    localStorage.setItem(LS_LOGGED_IN_USER_KEY, JSON.stringify(userToSave));
    return userToSave;
  }
  
  return null;
};

// Mock Login with Google
// Since we don't have a real backend to verify tokens, we simulate it
export const loginWithGoogle = (): User => {
    const users = getAllUsers();
    const googleEmail = "siswa.pintar@gmail.com"; // Mock Email
    const googleName = "Siswa Google"; // Mock Name
    
    // Use email as NISN for Google Users or generate a unique ID
    const googleNisn = googleEmail; 

    let user = users.find(u => u.nisn === googleNisn);

    if (!user) {
        // Auto-register if not exists
        user = {
            fullName: googleName,
            nisn: googleNisn,
            email: googleEmail,
            photoUrl: "https://lh3.googleusercontent.com/a/default-user=s96-c",
            password: "" // No password for Google users
        };
        users.push(user);
        saveAllUsers(users);
    }

    // Login
    const { password, ...userToSave } = user;
    localStorage.setItem(LS_LOGGED_IN_USER_KEY, JSON.stringify(userToSave));
    return userToSave;
};

// Logout the current user
export const logoutUser = (): void => {
  localStorage.removeItem(LS_LOGGED_IN_USER_KEY);
};

// Get the currently logged-in user from session
export const getLoggedInUser = (): User | null => {
  const userJson = localStorage.getItem(LS_LOGGED_IN_USER_KEY);
  return userJson ? JSON.parse(userJson) : null;
};
