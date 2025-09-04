// src/components/UserDashboard.js
import React from 'react';
import { SignOutButton } from '@clerk/clerk-react';
import { useUserContext } from '../auth/UserContext';

const UserDashboard = () => {
  const { user } = useUserContext();

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Welcome, {user?.firstName || user?.fullName || 'User'}!</h2>
      <SignOutButton>
        <button>Sign Out</button>
      </SignOutButton>
    </div>
  );
};

export default UserDashboard;
