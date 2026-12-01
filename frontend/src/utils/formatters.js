// Formatting helpers for numbers, XP, and dates
export function formatXP(points) {
  if (!points) return '0 XP';
  if (points >= 1000) {
    return `${(points / 1000).toFixed(1)}k XP`;
  }
  return `${points} XP`;
}

export function formatTimeAgo(timestamp) {
  if (!timestamp) return 'Just now';
  return timestamp;
}
