import React from 'react';
import UserProfileView from '../../components/UserProfileView';

export function ProfilePage({ activeUser, userSubmissions }) {
  return <UserProfileView activeUser={activeUser} userSubmissions={userSubmissions} />;
}

export default ProfilePage;
