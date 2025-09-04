// src/auth/ClerkSignIn.js
import React from 'react';
import { SignIn } from '@clerk/clerk-react';

const ClerkSignIn = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Please Sign In</h2>
      <SignIn routing="hash" />
    </div>
  );
};

export default ClerkSignIn;
