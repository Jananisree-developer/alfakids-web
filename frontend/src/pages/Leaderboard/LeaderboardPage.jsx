import React from 'react';
import Leaderboards from '../../components/Leaderboards';

export function LeaderboardPage({ leaderboardUsers, activeUser }) {
  return <Leaderboards leaderboardUsers={leaderboardUsers} activeUser={activeUser} />;
}

export default LeaderboardPage;
