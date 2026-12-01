import React from 'react';
import SEO from '../../components/SEO/SEO';
import ChallengesHub from '../../components/ChallengesHub';

export function ChallengesPage({ challenges, activeUser, onJoinChallenge, onOpenCreationModal }) {
  return (
    <>
      <SEO 
        title="Kids Learning Challenges"
        description="Join coding, science, dance, robotics, chess, and creativity challenges designed for young learners."
        keywords="kids challenges, coding for kids, robotics, science experiments, dance challenges, STEM education"
      />
      <ChallengesHub 
        challenges={challenges}
        activeUser={activeUser}
        onJoinChallenge={onJoinChallenge}
        onOpenCreationModal={onOpenCreationModal}
      />
    </>
  );
}

export default ChallengesPage;
