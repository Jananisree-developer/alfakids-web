// VideoLinkChecker.jsx
//
// Client-side only. Given a video LINK (YouTube, etc.), checks
// whether the content looks kid-safe by scanning the video's public
// thumbnail image with NSFWJS.
//
// HONEST LIMITATION: this can only ever check the thumbnail image,
// never the actual video content, because a browser cannot read
// pixel data from a cross-origin video it doesn't have CORS access
// to. A video with a clean thumbnail but unsafe content inside will
// NOT be caught by this. Treat it as a first filter, not a guarantee.
//
// Install first:
//   npm install nsfwjs @tensorflow/tfjs

import { useState, useCallback } from "react";
import * as nsfwjs from "nsfwjs";

// ---- Config -----------------------------------------------------------

// Score (0-1) above which content is flagged as unsafe.
const UNSAFE_THRESHOLD = 0.7;

// Cache the model so it only loads once per page session.
let modelPromise = null;
function loadModel() {
  if (!modelPromise) modelPromise = nsfwjs.load();
  return modelPromise;
}

// ---- Link parsing: figure out platform + a public thumbnail URL -------

function parseVideoLink(rawUrl) {
  let u;
  try {
    u = new URL(rawUrl);
  } catch {
    return { platform: "invalid", thumbnailUrl: null };
  }
  const host = u.hostname.replace("www.", "");

  // YouTube: watch?v=ID or youtu.be/ID
  if (host === "youtube.com" || host === "m.youtube.com") {
      const id = u.searchParams.get("v");
      
      console.log("idss",id);
      
    if (id) {
      return {
        platform: "youtube",
        thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      };
    }
  }
  if (host === "youtu.be") {
    const id = u.pathname.slice(1);
    if (id) {
      return {
        platform: "youtube",
        thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      };
    }
  }

  // Vimeo thumbnails require an API call (not just a URL pattern),
  // so we're honest that we can't check it from pure client-side code.
  if (host.includes("vimeo.com")) {
    return { platform: "vimeo", thumbnailUrl: null };
  }

  // Instagram, TikTok, Facebook, etc: no public thumbnail without
  // API credentials/auth. Flag as unsupported rather than guessing.
  if (host.includes("instagram.com")) return { platform: "instagram", thumbnailUrl: null };
  if (host.includes("tiktok.com")) return { platform: "tiktok", thumbnailUrl: null };
  if (host.includes("facebook.com") || host.includes("fb.watch"))
    return { platform: "facebook", thumbnailUrl: null };

  return { platform: "unknown", thumbnailUrl: null };
}

// Load an image cross-origin so we're allowed to read its pixels.
// Only works if the host sends CORS headers back (YouTube's does).
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("cors-or-network-error"));
    img.src = url;
  });
}

function scoreFromPredictions(predictions) {
  const byClass = Object.fromEntries(predictions.map((p) => [p.className, p.probability]));
  const porn = byClass.Porn || 0;
  const hentai = byClass.Hentai || 0;
  const sexy = byClass.Sexy || 0;
  return Math.min(1, porn + hentai + sexy * 0.5);
}

// ---- The hook -----------------------------------------------------------

export function useVideoLinkChecker() {
  // idle | checking | done
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  // result.verdict: "safe" | "flagged" | "cant-check"

  const checkLink = useCallback(async (url) => {
    setStatus("checking");
    setResult(null);

    const { platform, thumbnailUrl } = parseVideoLink(url);

    if (platform === "invalid") {
      const r = { verdict: "cant-check", platform, reason: "Not a valid URL" };
      setResult(r);
      setStatus("done");
      return r;
    }

    if (!thumbnailUrl) {
      const r = {
        verdict: "cant-check",
        platform,
        reason: `${platform === "unknown" ? "This site" : platform} doesn't expose a public thumbnail we can check from the browser`,
      };
      setResult(r);
      setStatus("done");
      return r;
    }

    try {
      const model = await loadModel();
      const img = await loadImage(thumbnailUrl);
      const predictions = await model.classify(img);
      const score = scoreFromPredictions(predictions);

      const r = {
        verdict: score >= UNSAFE_THRESHOLD ? "flagged" : "safe",
        platform,
        score,
        thumbnailUrl,
      };
      setResult(r);
      setStatus("done");
      return r;
    } catch {
      const r = {
        verdict: "cant-check",
        platform,
        reason: "Couldn't load the thumbnail (likely blocked by CORS)",
      };
      setResult(r);
      setStatus("done");
      return r;
    }
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setResult(null);
  }, []);

  return { status, result, checkLink, reset };
}

// ---- A ready-to-use input + result UI ------------------------------------

export default function VideoLinkChecker() {
  const [link, setLink] = useState("");
  const { status, result, checkLink } = useVideoLinkChecker();

  const handleCheck = () => {
    if (link.trim()) checkLink(link.trim());
  };

  return (
    <div style={{ maxWidth: 480, display: "flex", flexDirection: "column", gap: 10 }}>
      <label style={{ fontSize: 13, fontWeight: 600 }}>Video link</label>
      <input
        type="url"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        placeholder="https://youtube.com/watch?v=..."
        style={{ padding: "10px 12px", borderRadius: 10, border: "1px solid #ddd" }}
      />
      <button
        onClick={handleCheck}
        disabled={status === "checking" || !link.trim()}
        style={{
          padding: "10px 12px",
          borderRadius: 10,
          border: "none",
          background: "#5B5FEF",
          color: "white",
          fontWeight: 600,
          cursor: "pointer",
          opacity: status === "checking" ? 0.6 : 1,
        }}
      >
        {status === "checking" ? "Checking..." : "Check content"}
      </button>

      {result?.verdict === "safe" && (
        <p style={{ color: "#1a7f37", fontSize: 13 }}>
          ✓ Thumbnail looks kid-safe (score: {result.score.toFixed(2)})
        </p>
      )}
      {result?.verdict === "flagged" && (
        <p style={{ color: "#c0392b", fontSize: 13 }}>
          ✗ Flagged as unsafe (score: {result.score.toFixed(2)})
        </p>
      )}
      {result?.verdict === "cant-check" && (
        <p style={{ color: "#b8860b", fontSize: 13 }}>
          ⚠ Can't verify this automatically — {result.reason}. Needs manual review.
        </p>
      )}
    </div>
  );
}