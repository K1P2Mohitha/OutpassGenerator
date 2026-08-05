import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const PRESET_USERS = {
  STUDENT_1: {
    uid: 'std-2021cs0142',
    name: 'Ananya R',
    email: 'ananya.cs21@svce.ac.in',
    rollNumber: '2021CS0142',
    department: 'Computer Science & Engineering',
    year: 'III Year',
    hostelBlock: 'Girls Hostel - Block B',
    roomNumber: 'B-304',
    parentName: 'Mr. K. Ramesh',
    parentPhone: '+91 98401 23456',
    role: 'STUDENT'
  },
  STUDENT_2: {
    uid: 'std-2021ec0089',
    name: 'Kavin S',
    email: 'kavin.ec21@svce.ac.in',
    rollNumber: '2021EC0089',
    department: 'Electronics & Communication',
    year: 'III Year',
    hostelBlock: 'Boys Hostel - Block A',
    roomNumber: 'A-112',
    parentName: 'Mr. V. Sundaram',
    parentPhone: '+91 97908 11223',
    role: 'STUDENT'
  },
  WARDEN: {
    uid: 'warden-001',
    name: 'Mrs. K. Savitha',
    email: 'warden.savitha@svce.ac.in',
    staffId: 'W-SAVITHA-01',
    role: 'ADMIN', // Warden / Admin
    designation: 'Senior Girls Hostel Warden',
    assignedBlock: 'Girls Hostel - Block B'
  },
  SECURITY: {
    uid: 'sec-001',
    name: 'Officer Rajan M',
    email: 'gate.security@svce.ac.in',
    staffId: 'SEC-GATE-01',
    role: 'SECURITY',
    designation: 'Main Security Gate Officer',
    gateLocation: 'Main SVCE Campus Gate'
  }
};

const STORAGE_AUTH_KEY = 'svce_outpass_auth_user_v1';

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem(STORAGE_AUTH_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return PRESET_USERS.STUDENT_1;
      }
    }
    return PRESET_USERS.STUDENT_1; // Default logged in student for smooth demo preview
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_AUTH_KEY);
    }
  }, [currentUser]);

  const loginAsPreset = (presetKey) => {
    if (PRESET_USERS[presetKey]) {
      setCurrentUser(PRESET_USERS[presetKey]);
      return PRESET_USERS[presetKey];
    }
  };

  const customLogin = (role, email, rollOrStaff) => {
    let user;
    if (role === 'STUDENT') {
      user = {
        uid: `std-${rollOrStaff.toLowerCase()}`,
        name: email.split('@')[0] || 'Student',
        email,
        rollNumber: rollOrStaff || '2021CS0142',
        department: 'Computer Science',
        year: 'III Year',
        hostelBlock: 'Girls Hostel - Block B',
        roomNumber: 'B-304',
        parentName: 'Mr. Parent',
        parentPhone: '+91 98400 00000',
        role: 'STUDENT'
      };
    } else {
      user = {
        uid: `staff-${rollOrStaff.toLowerCase()}`,
        name: email.split('@')[0] || 'Staff Member',
        email,
        staffId: rollOrStaff || 'STAFF-01',
        role: role === 'SECURITY' ? 'SECURITY' : 'ADMIN',
        designation: role === 'SECURITY' ? 'Gate Security Officer' : 'Hostel Warden',
        assignedBlock: 'All Hostel Blocks'
      };
    }
    setCurrentUser(user);
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        loginAsPreset,
        customLogin,
        logout,
        PRESET_USERS
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
