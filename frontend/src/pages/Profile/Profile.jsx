import React from 'react';
import SEO from '../../components/SEO/SEO';
import UserProfileView from '../../components/UserProfileView';

export function ProfilePage({ activeUser, userSubmissions }) {
  const userName = activeUser?.name || 'Student Creator';
  const userHandle = activeUser?.handle || '@creator';

  return (
    <>
      <SEO 
        title={`${userName} (${userHandle}) | Profile`}
        description={`View ${userName}'s achievements, unlocked badges, challenge submissions, and progress level on AlfaKidz.`}
        keywords={`${userName}, student profile, kid creator, achievements, AlfaKidz`}
        image={activeUser?.avatar}
        schemaType="Person"
        schemaData={{
          name: userName,
          title: "Student Learner",
          image: activeUser?.avatar
        }}
      />
      <UserProfileView activeUser={activeUser} userSubmissions={userSubmissions} />
    </>
  );
}

export default ProfilePage;
