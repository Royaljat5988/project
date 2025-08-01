import React, { useContext } from 'react';
import { ProfileContext } from './App';

function Profile() {
  const { profileData } = useContext(ProfileContext);

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>Profile Page</h1>
      {profileData ? (
        <div style={{ marginTop: '20px' }}>
          <h2>Welcome,</h2>
          <img src="Rahulimage" alt="Profile" style={{ width: '100px', borderRadius: '50%', marginBottom: '20px' }} />
          <p><strong>Email:</strong> {profileData.email}</p>
        </div>
      ) : (
        <p>Please login to view your profile.</p>
      )}
    </div>
  
  );
}

export default Profile;