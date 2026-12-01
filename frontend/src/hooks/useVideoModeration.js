// useVideoModeration.js
//
// Reusable hook for checking whether an uploaded video contains
// NSFW/explicit content, using NSFWJS (TensorFlow.js) running fully
// client-side in the browser (no server, no external API calls).
//
// Install first:
//   npm install nsfwjs @tensorflow/tfjs
//
// Usage:
//   const { status, result, checkVideo, reset } = useVideoModeration();
//   await checkVideo(file); // file = File object from <input type="file">

import { useState, useCallback, useRef } from "react";
import * as tf from "@tensorflow/tfjs";
import * as nsfwjs from "nsfwjs";

// ---- Tunables -------------------------------------------------------

// How often to sample a frame from the video (seconds).
// Smaller = more accurate, slower. 1s is a reasonable default.
const SAMPLE_INTERVAL_SECONDS = 1;

// Cap on number of frames checked per video, so a 2-hour video
// doesn't take forever. 40 frames is generally enough to catch
// sustained explicit content.
const MAX_FRAMES_TO_CHECK = 40;

// If any single frame's combined "unsafe" score exceeds this,
// the video is flagged. Score is 0-1 (Porn + Hentai + Sexy*0.5).
const UNSAFE_THRESHOLD = 0.7;

// Cache the loaded model across calls/components so we don't
// re-download and re-init the model on every video check.
let modelPromise = null;
function loadModel() {
  if (!modelPromise) {
    // MobileNetV2-based model, ~4MB, hosted by the nsfwjs team by default.
    // For production, self-host the model files and point load() at your
    // own URL so you're not dependent on a third-party CDN's uptime.
    modelPromise = nsfwjs.load();
  }
  return modelPromise;
}

// Combine per-class predictions into a single 0-1 "unsafe" score.
function scoreFromPredictions(predictions) {
  const byClass = Object.fromEntries(
    predictions.map((p) => [p.className, p.probability])
  );
  const porn = byClass.Porn || 0;
  const hentai = byClass.Hentai || 0;
  const sexy = byClass.Sexy || 0;
  // Sexy (suggestive but not explicit) is weighted less than
  // outright Porn/Hentai. Tune these weights to your policy.
  return Math.min(1, porn + hentai + sexy * 0.5);
}

// Grab a single frame from a video element at time `t` (seconds)
// and return it as an HTMLCanvasElement.
function captureFrameAt(videoEl, t) {
  return new Promise((resolve, reject) => {
    const onSeeked = () => {
      videoEl.removeEventListener("seeked", onSeeked);
      const canvas = document.createElement("canvas");
      canvas.width = videoEl.videoWidth;
      canvas.height = videoEl.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
      resolve(canvas);
    };
    videoEl.addEventListener("seeked", onSeeked);
    videoEl.currentTime = t;
    videoEl.onerror = () => reject(new Error("Failed to seek video"));
  });
}

export function useVideoModeration() {
  // idle | loading-model | extracting | checking | done | error
  const [status, setStatus] = useState("idle");
  const [progress, setProgress] = useState(0); // 0-100
  const [result, setResult] = useState(null); // { safe, maxScore, flaggedAt, frameResults }
  const [error, setError] = useState(null);
  const cancelRef = useRef(false);

  const reset = useCallback(() => {
    setStatus("idle");
    setProgress(0);
    setResult(null);
    setError(null);
    cancelRef.current = false;
  }, []);

  const checkVideo = useCallback(async (file) => {
    cancelRef.current = false;
    setError(null);
    setResult(null);
    setProgress(0);

    if (!file || !file.type.startsWith("video/")) {
      setError("Please provide a video file.");
      setStatus("error");
      return { safe: false, error: "invalid-file" };
    }

    try {
      setStatus("loading-model");
      const model = await loadModel();

      setStatus("extracting");
      const videoEl = document.createElement("video");
      videoEl.muted = true;
      videoEl.src = URL.createObjectURL(file);
      videoEl.preload = "auto";

      await new Promise((resolve, reject) => {
        videoEl.onloadedmetadata = resolve;
        videoEl.onerror = () => reject(new Error("Could not read video file"));
      });

      const duration = videoEl.duration;
      if (!isFinite(duration) || duration <= 0) {
        throw new Error("Could not determine video duration");
      }

      // Build the list of timestamps to sample, capped at MAX_FRAMES_TO_CHECK.
      const rawTimestamps = [];
      for (let t = 0; t < duration; t += SAMPLE_INTERVAL_SECONDS) {
        rawTimestamps.push(t);
      }
      let timestamps = rawTimestamps;
      if (timestamps.length > MAX_FRAMES_TO_CHECK) {
        const step = timestamps.length / MAX_FRAMES_TO_CHECK;
        timestamps = Array.from(
          { length: MAX_FRAMES_TO_CHECK },
          (_, i) => rawTimestamps[Math.floor(i * step)]
        );
      }

      setStatus("checking");
      const frameResults = [];
      let maxScore = 0;
      let flaggedAt = null;

      for (let i = 0; i < timestamps.length; i++) {
        if (cancelRef.current) {
          setStatus("idle");
          return { safe: false, cancelled: true };
        }

        const t = timestamps[i];
        const canvas = await captureFrameAt(videoEl, t);
        const predictions = await model.classify(canvas);
        const score = scoreFromPredictions(predictions);

        frameResults.push({ time: t, score, predictions });
        if (score > maxScore) maxScore = score;

        // Early exit: if we've already found something clearly unsafe,
        // no need to burn time/battery checking the rest of the video.
        if (score >= UNSAFE_THRESHOLD && flaggedAt === null) {
          flaggedAt = t;
          setProgress(100);
          break;
        }

        setProgress(Math.round(((i + 1) / timestamps.length) * 100));
        // Let TF release intermediate tensors between frames.
        tf.engine().endScope();
        tf.engine().startScope();
      }

      URL.revokeObjectURL(videoEl.src);

      const finalResult = {
        safe: maxScore < UNSAFE_THRESHOLD,
        maxScore,
        flaggedAt,
        framesChecked: frameResults.length,
        frameResults, // keep for debugging/audit; strip before logging if PII-sensitive
      };

      setResult(finalResult);
      setStatus("done");
      return finalResult;
    } catch (err) {
      console.error("Video moderation failed:", err);
      setError(err.message || "Video moderation failed");
      setStatus("error");
      return { safe: false, error: err.message };
    }
  }, []);

  const cancel = useCallback(() => {
    cancelRef.current = true;
  }, []);

  return { status, progress, result, error, checkVideo, cancel, reset };
}