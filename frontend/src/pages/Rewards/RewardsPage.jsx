import React from 'react';
import RewardsShop from '../../components/RewardsShop';

export function RewardsPage({ rewards, activeUser, onRedeemReward }) {
  return <RewardsShop rewards={rewards} activeUser={activeUser} onRedeemReward={onRedeemReward} />;
}

export default RewardsPage;
