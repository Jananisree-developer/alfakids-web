import React from 'react';
import ChallengesHub from '../../components/ChallengesHub';

export function ChallengesPage({ challenges, activeUser, onJoinChallenge, onOpenCreationModal }) {
  return (
    <ChallengesHub 
      challenges={challenges}
      activeUser={activeUser}
      onJoinChallenge={onJoinChallenge}
      onOpenCreationModal={onOpenCreationModal}
    />
  );
}

export default ChallengesPage;
