import React from 'react';
import SEO from '../../components/SEO/SEO';
import Leaderboards from '../../components/Leaderboards';

export function LeaderboardPage({ leaderboardUsers, activeUser }) {
  return (
    <>
      <SEO 
        title="Kids Leaderboard"
        description="See top-performing students, creators, schools, and challenge winners."
        keywords="kids leaderboard, student rankings, top creators, challenge winners, school leaderboard, AlfaKidz"
      />
      <Leaderboards leaderboardUsers={leaderboardUsers} activeUser={activeUser} />
    </>
  );
}

export default LeaderboardPage;
