/**
 * Calculates Points, Badges, XP, and Level based on Profile Rules:
 * - Every 10 Reels = 1 Badge
 * - Participating in 3 Challenges = 1 Reward Point
 * - Every 7-day Streak = 5 Points
 * - 10 New Friends in a Month = 1 Point
 * - 100 Views (Reels + Challenges) = 1 Point
 * - Total Points = Badges + Challenges Won + Streak Points + Reward Points + Friend Points + View Points
 * - 1,000 Points = 1 XP
 * - 1,000 XP = 1 Level Up
 */
function calculateUserStats(userStats) {
  const {
    reelsCount = 0,
    challengesParticipated = 0,
    challengesWon = 0,
    streakDays = 0,
    newFriendsThisMonth = 0,
    totalViews = 0,
    // Optional: comments rule from previous step
    commentsCount = 0, 
  } = userStats;

  // 1. Badges: Every 10 reels = 1 badge (1 badge = 1 point)
  const badges = Math.floor(reelsCount / 10);

  // 2. Rewards: Participating in 3 challenges = 1 reward point
  const rewardPoints = Math.floor(challengesParticipated / 3);

  // 3. Streak: Every 7-day streak completion = 5 points
  const streakPoints = Math.floor(streakDays / 7) * 5;

  // 4. Friends: 10 new friends in a month = 1 point
  const friendPoints = Math.floor(newFriendsThisMonth / 10);

  // 5. Views: 100 views per reel/challenge = 1 point
  const viewPoints = Math.floor(totalViews / 100);

  // 6. Comments (Optional): Every 20 comments = 1 point
  const commentPoints = Math.floor(commentsCount / 20);

  // 7. TOTAL POINTS FORMULA:
  // Points = Badges + Challenges Won + Streak Points + Reward Points + Friend Points + View Points
  const totalPoints =
    badges +
    challengesWon +
    streakPoints +
    rewardPoints +
    friendPoints +
    viewPoints +
    commentPoints;

  // 8. XP Calculation: 1000 Points = 1 XP
  const xp = Math.floor(totalPoints / 1000);
  const remainingPointsToNextXP = 1000 - (totalPoints % 1000);

  // 9. Level Up: 1000 XP = 1 Level Up (Base level is 1)
  const level = 1 + Math.floor(xp / 1000);
  const currentLevelXP = xp % 1000;
  const xpToNextLevel = 1000 - currentLevelXP;

  return {
    badges,
    pointsBreakdown: {
      fromBadges: badges,
      fromChallengesWon: challengesWon,
      fromRewardPoints: rewardPoints,
      fromStreak: streakPoints,
      fromFriends: friendPoints,
      fromViews: viewPoints,
      fromComments: commentPoints,
    },
    totalPoints,
    xp,
    level,
    progress: {
      pointsToNextXP: remainingPointsToNextXP,
      xpToNextLevel,
      levelProgressPercent: ((currentLevelXP / 1000) * 100).toFixed(1) + "%",
    },
  };
}