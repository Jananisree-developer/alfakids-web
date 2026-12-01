import { useEffect, useState } from "react";
import api from "../clientApi"; // adjust if your path differs

// 1800 -> "1.8K", 942 -> "942"
export const formatCount = (n) => {
  const num = Number(n) || 0;
  if (num >= 1_000_000)
    return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(num);
};

// Reusable: const { items, loading } = useChallengeCategories(10);
export default function useChallengeCategories(limit = 10) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const res = await api.post("gettrendingchallengecategories", { limit });
        if (active && res?.success) setItems(res.data || []);
      } catch (err) {
        console.error("Failed to fetch challenge categories:", err);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [limit]);

  return { items, loading };
}
