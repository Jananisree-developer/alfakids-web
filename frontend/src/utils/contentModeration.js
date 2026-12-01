// src/utils/contentModeration.js
import * as tf from "@tensorflow/tfjs";
import * as nsfwjs from "nsfwjs";

let modelPromise = null;

const loadModel = async () => {
  if (!modelPromise) {
    modelPromise = nsfwjs.load();
  }
  return modelPromise;
};

export const checkVideoContentSafety = async (videoSource, sampleCount = 4) => {
  return new Promise(async (resolve) => {
    try {
      const model = await loadModel();
      const video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.crossOrigin = "anonymous";

      const url =
        typeof videoSource === "string"
          ? videoSource
          : URL.createObjectURL(videoSource);

      video.src = url;

      video.onloadeddata = async () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const duration = video.duration || 4;
        const step = duration / (sampleCount + 1);

        for (let i = 1; i <= sampleCount; i++) {
          video.currentTime = step * i;
          await new Promise((r) => (video.onseeked = r));

          canvas.width = video.videoWidth || 320;
          canvas.height = video.videoHeight || 240;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

          const predictions = await model.classify(canvas);
          const porn = predictions.find((p) => p.className === "Porn")?.probability || 0;
          const hentai = predictions.find((p) => p.className === "Hentai")?.probability || 0;
          const sexy = predictions.find((p) => p.className === "Sexy")?.probability || 0;

          // Strict rules for children's platform
          if (porn > 0.35 || hentai > 0.35 || sexy > 0.65) {
            if (typeof videoSource !== "string") URL.revokeObjectURL(url);
            return resolve({
              safe: false,
              reason: "Inappropriate adult or provocative content detected! AlfaKidz is strictly for kids.",
            });
          }
        }

        if (typeof videoSource !== "string") URL.revokeObjectURL(url);
        resolve({ safe: true });
      };

      video.onerror = () => {
        resolve({
          safe: false,
          reason: "Unable to inspect video format. Please upload an MP4 or WebM video.",
        });
      };
    } catch (err) {
      console.error(err);
      resolve({ safe: false, reason: "AI Moderation scan failed." });
    }
  });
};