import React from 'react';
import SEO from '../../components/SEO/SEO';
import RewardsShop from '../../components/RewardsShop';

export function RewardsPage({ rewards, activeUser, onRedeemReward }) {
  return (
    <>
      <SEO 
        title="Rewards & Level Up"
        description="Earn XP, unlock badges, collect rewards, and level up through learning challenges."
        keywords="kids rewards, earn XP, unlock badges, redeem rewards, level up, gamified education, AlfaKidz"
      />
      <RewardsShop rewards={rewards} activeUser={activeUser} onRedeemReward={onRedeemReward} />
    </>
  );
}

export default RewardsPage;
