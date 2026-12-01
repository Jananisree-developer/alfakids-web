// useLinkThumbnailModeration.js
//
// FRONTEND-ONLY moderation for video *links* (no file upload).
// Since we never have the actual video file, we can only inspect
// the platform's public thumbnail image — not the video content.
//
// IMPORTANT LIMITATION (please read):
// This catches obviously explicit *thumbnails* only. A video with a
// clean thumbnail but explicit content inside it will NOT be caught.
// Treat this as a first, weak filter — not real protection. Real
// protection requires a backend that downloads/scans the actual
// video (see the note in the chat for the server-side approach).
//
// Install first:
//   npm install nsfwjs @tensorflow/tfjs

import { useState, useCallback } from "react";
import * as nsfwjs from "nsfwjs";

// Same scoring logic as the file-upload version, kept consistent
// so both approaches use the same policy threshold.
const UNSAFE_THRESHOLD = 0.7;

let modelPromise = null;
function loadModel() {
  if (!modelPromise) modelPromise = nsfwjs.load();
  return modelPromise;
}

function scoreFromPredictions(predictions) {
  const byClass = Object.fromEntries(
    predictions.map((p) => [p.className, p.probability])
  );
  const porn = byClass.Porn || 0;
  const hentai = byClass.Hentai || 0;
  const sexy = byClass.Sexy || 0;
  return Math.min(1, porn + hentai + sexy * 0.5);
}

// Work out the platform + a public thumbnail URL we can actually fetch.
// Extend this as you support more platforms.
export function parseVideoLink(url) {
  try {
    const u = new URL(url);
    const host = u.hostname.replace("www.", "");

    // YouTube: youtube.com/watch?v=ID or youtu.be/ID
    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = u.searchParams.get("v");
      if (id) {
        return {
          platform: "youtube",
          videoId: id,
          thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
        };
      }
    }
    if (host === "youtu.be") {
      const id = u.pathname.slice(1);
      if (id) {
        return {
          platform: "youtube",
          videoId: id,
          thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
        };
      }
    }

    // Instagram / TikTok / others: no reliable public thumbnail
    // without API credentials. Flag as unsupported rather than
    // pretending we checked something.
    if (host.includes("instagram.com")) {
      return { platform: "instagram", videoId: null, thumbnailUrl: null };
    }
    if (host.includes("tiktok.com")) {
      return { platform: "tiktok", videoId: null, thumbnailUrl: null };
    }

    return { platform: "unknown", videoId: null, thumbnailUrl: null };
  } catch {
    return { platform: "invalid", videoId: null, thumbnailUrl: null };
  }
}

// Load an image with crossOrigin enabled so the canvas isn't
// "tainted" and we're allowed to read its pixels. This only works
// if the image host sends CORS headers — YouTube's thumbnail CDN
// generally does, most other hosts don't.
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load thumbnail (CORS or network)"));
    img.src = url;
  });
}

export function useLinkThumbnailModeration() {
  // idle | checking | done | error
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  // result shape:
  // {
  //   moderationStatus: "checked-safe" | "checked-flagged" | "unverified",
  //   platform, score, reason
  // }

  const checkLink = useCallback(async (url) => {
    setStatus("checking");
    setResult(null);

    const { platform, thumbnailUrl } = parseVideoLink(url);

    if (platform === "invalid") {
      const r = {
        moderationStatus: "unverified",
        platform,
        reason: "Not a valid URL",
      };
      setResult(r);
      setStatus("done");
      return r;
    }

    if (!thumbnailUrl) {
      // Platform we can't check from the frontend (Instagram, TikTok, etc).
      // We do NOT block submission here — we honestly mark it unverified
      // so a human/backend can review it later, instead of pretending
      // it's safe or blocking legitimate users unfairly.
      const r = {
        moderationStatus: "unverified",
        platform,
        reason: `No public thumbnail available for ${platform}; needs manual review`,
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
        moderationStatus: score >= UNSAFE_THRESHOLD ? "checked-flagged" : "checked-safe",
        platform,
        score,
        thumbnailUrl,
      };
      setResult(r);
      setStatus("done");
      return r;
    } catch (err) {
      // Usually a CORS failure on the thumbnail fetch. Don't silently
      // pass it off as safe — mark unverified so it's still reviewable.
      const r = {
        moderationStatus: "unverified",
        platform,
        reason: err.message,
      };
      setResult(r);
      setStatus("error");
      return r;
    }
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setResult(null);
  }, []);

  return { status, result, checkLink, reset };
}