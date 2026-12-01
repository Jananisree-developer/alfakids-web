import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from '../pages/Home/Home';
import ChallengesPage from '../pages/Challenges/Challenges';
import ReelsFeed from '../pages/Reels/Reels';
import SkillsHub from '../pages/Skills/Skills';
import LeaderboardPage from '../pages/Leaderboard/Leaderboard';
import RewardsPage from '../pages/Rewards/Rewards';
import ParentZonePage from '../pages/ParentZone/ParentZone';
import ProfilePage from '../pages/Profile/Profile';
import CommunityPage from '../pages/Community/Community';
import SettingsPage from '../pages/Settings/Settings';
import DesignSystemPage from '../pages/DesignSystem/DesignSystemPage';
import PasswordResetFlow from '../auth/PasswordResetFlow';
import AuthIntro from '../auth/AuthIntro';
import ProfileStatus from '../components/profile/profile_status/ProfileStatus';
import LevelUpRewards from '../pages/levelup/Leveluprewards';

export function AppRoutes({
  activeUser,
  challenges,
  submissions,
  leaderboardUsers,
  rewards,
  onLike,
  onJoinChallenge,
  onRedeemReward,
  onOpenCreationModal,
  onOpenSubmissionModal
}) {
  return (
    <Routes>
      <Route
        path="/home"
        element={
          <HomePage
            submissions={submissions}
            activeUser={activeUser}
            challenges={challenges}
            onLike={onLike}
            onOpenSubmissionModal={onOpenSubmissionModal}
            onOpenChallengeModal={onJoinChallenge}
            onOpenCreationModal={onOpenCreationModal}
          />
        }
      />
      <Route
        path="/challenges"
        element={
          <ChallengesPage
            challenges={challenges}
            activeUser={activeUser}
            onJoinChallenge={onJoinChallenge}
            onOpenCreationModal={onOpenCreationModal}
          />
        }
      />
      <Route
        path="/reels"
        element={
          <ReelsFeed
            onJoinChallenge={onJoinChallenge}
          />
        }
      />
      <Route
        path="/skills"
        element={<SkillsHub />}
      />
      <Route
        path="/leaderboard"
        element={
          <LeaderboardPage
            leaderboardUsers={leaderboardUsers}
            activeUser={activeUser}
          />
        }
      />
        <Route
        path="/levelupreward"
        element={
          <LevelUpRewards/>
        }
      />
      <Route
        path="/rewards"
        element={
          <RewardsPage
            rewards={rewards}
            activeUser={activeUser}
            onRedeemReward={onRedeemReward}
          />
        }
      />
      <Route
        path="/parent"
        element={
          <ParentZonePage
            activeUser={activeUser}
          />
        }
      />
      <Route
        path="/parent-zone"
        element={
          <ParentZonePage
            activeUser={activeUser}
          />
        }
      />
      <Route
        path="/profile"
        element={
          <ProfilePage
            activeUser={activeUser}
            userSubmissions={submissions}
          />
        }
      />

       <Route
        path="/profile-status"
        element={
         <ProfileStatus/> 
        }
      />
      <Route
        path="/community"
        element={
          <CommunityPage
            submissions={submissions}
          />
        }
      />
      <Route
        path="/settings"
        element={
          <SettingsPage
            activeUser={activeUser}
          />
        }
      />

        <Route path="/auth-intro" element={<AuthIntro />} />
      <Route
        path="/design-system"
        element={<DesignSystemPage />}
      />
     
        <Route
          path="/forgot-password"
          element={<PasswordResetFlow />}
        />

        
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}

export default AppRoutes;

