import React from 'react';
import ReelsFeed from '../../components/ReelsFeed';

export function HomePage({ submissions, activeUser, onLike, onOpenSubmissionModal, onOpenChallengeModal }) {
  return (
    <div className="space-y-6">
      <ReelsFeed 
        submissions={submissions}
        activeUser={activeUser}
        onLike={onLike}
        onOpenSubmissionModal={onOpenSubmissionModal}
        onOpenChallengeModal={onOpenChallengeModal}
      />
    </div>
  );
}

export default HomePage;
