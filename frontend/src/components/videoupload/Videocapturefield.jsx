// VideoCaptureField.jsx
//
// Flow:
//   1. User records a video (camera) OR picks an existing video file
//   2. We run the FULL NSFWJS frame-by-frame check on the raw Blob,
//      client-side, BEFORE anything is uploaded
//   3. If flagged -> stop, nothing is ever sent to your server
//   4. If safe -> upload the Blob to YOUR backend API, get back a URL,
//      and hand that URL to the parent form (e.g. sets submissionLink)
//
// Requires: npm install nsfwjs @tensorflow/tfjs
// Requires: useVideoModeration.js (the frame-checking hook from earlier)

import { useState, useRef, useCallback } from "react";
import { useVideoModeration } from "../../hooks/useVideoModeration";


// ---- Swap this one function for your real backend call -------------
// Contract: takes a video Blob, returns the public URL your backend
// stored it at. Adjust the endpoint/response shape to match your API.
async function uploadVideoToBackend(blob, { onProgress } = {}) {
  const formData = new FormData();
  formData.append("video", blob, `submission-${Date.now()}.webm`);

  const response = await fetch("/api/videos/upload", {
    method: "POST",
    body: formData,
    // If your API needs auth, add it here, e.g.:
    // headers: { Authorization: `Bearer ${yourAuthToken}` },
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.status}`);
  }

  const data = await response.json();
  // Expecting your backend to respond with something like { url: "https://..." }
  return data.url;
}
// ----------------------------------------------------------------------

export default function VideoCaptureField({ onVideoLinkReady, onCleared }) {
  const { status: modStatus, result: modResult, checkVideo, reset: resetMod } =
    useVideoModeration();

  // idle | recording | reviewing | uploading | done | error
  const [phase, setPhase] = useState("idle");
  const [videoBlob, setVideoBlob] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const streamRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const videoPreviewRef = useRef(null);

  // --- Recording controls ---------------------------------------------

  const startRecording = async () => {
    setErrorMsg(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      streamRef.current = stream;
      if (videoPreviewRef.current) {
        videoPreviewRef.current.srcObject = stream;
      }

      chunksRef.current = [];
      const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        stream.getTracks().forEach((t) => t.stop());
        handleCapturedBlob(blob);
      };

      recorderRef.current = recorder;
      recorder.start();
      setPhase("recording");
    } catch (err) {
      setErrorMsg("Camera access denied or unavailable.");
      setPhase("error");
    }
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
  };

  // --- File picker fallback (choose an existing video instead of recording) ---

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) handleCapturedBlob(file);
  };

  // --- Shared: once we have a Blob (recorded or picked), moderate it ---

  const handleCapturedBlob = useCallback(
    async (blob) => {
      setVideoBlob(blob);
      setPreviewUrl(URL.createObjectURL(blob));
      setPhase("reviewing");

      const outcome = await checkVideo(blob);

      if (!outcome.safe) {
        setPhase("error");
        setErrorMsg(
          outcome.error
            ? "Couldn't process this video. Please try again."
            : "This video was flagged and can't be submitted."
        );
        onCleared?.();
        return;
      }

      // Passed moderation — now upload to your backend.
      setPhase("uploading");
      try {
        const url = await uploadVideoToBackend(blob);
        setPhase("done");
        onVideoLinkReady?.(url);
      } catch (err) {
        setPhase("error");
        setErrorMsg("Upload failed. Please try again.");
        onCleared?.();
      }
    },
    [checkVideo, onVideoLinkReady, onCleared]
  );

  const handleRetry = () => {
    setPhase("idle");
    setVideoBlob(null);
    setPreviewUrl(null);
    setErrorMsg(null);
    resetMod();
    onCleared?.();
  };

  // --- UI ---------------------------------------------------------------

  return (
    <div className="space-y-2">
      <label className="text-xs font-black text-slate-800 block">
        Record or Upload Video *
      </label>

      {phase === "idle" && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={startRecording}
            className="flex-1 bg-[#F6F4FE] hover:bg-indigo-50 text-purple-700 font-bold text-xs py-3.5 rounded-2xl transition-all"
          >
            🎥 Record Video
          </button>
          <label className="flex-1 bg-[#F6F4FE] hover:bg-indigo-50 text-purple-700 font-bold text-xs py-3.5 rounded-2xl transition-all text-center cursor-pointer">
            📁 Choose File
            <input
              type="file"
              accept="video/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        </div>
      )}

      {phase === "recording" && (
        <div className="space-y-2">
          <video
            ref={videoPreviewRef}
            autoPlay
            muted
            className="w-full rounded-2xl bg-black aspect-video"
          />
          <button
            type="button"
            onClick={stopRecording}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold text-xs py-3.5 rounded-2xl transition-all"
          >
            ⏹ Stop Recording
          </button>
        </div>
      )}

      {(phase === "reviewing" || phase === "uploading") && (
        <div className="space-y-2">
          {previewUrl && (
            <video
              src={previewUrl}
              controls
              className="w-full rounded-2xl bg-black aspect-video"
            />
          )}
          <p className="text-[11px] text-purple-500">
            {phase === "reviewing"
              ? `Checking video content... ${modStatus === "checking" ? "" : ""}`
              : "Uploading..."}
          </p>
        </div>
      )}

      {phase === "done" && (
        <div className="space-y-2">
          {previewUrl && (
            <video
              src={previewUrl}
              controls
              className="w-full rounded-2xl bg-black aspect-video"
            />
          )}
          <p className="text-[11px] text-emerald-600">
            ✓ Video passed content check and was uploaded
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className="text-[11px] text-slate-400 underline"
          >
            Use a different video
          </button>
        </div>
      )}

      {phase === "error" && (
        <div className="space-y-2">
          <p className="text-[11px] text-red-600">
            {errorMsg || "Something went wrong."}
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className="text-[11px] text-purple-600 underline"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}