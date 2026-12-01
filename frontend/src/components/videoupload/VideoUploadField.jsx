// VideoUploadField.jsx
//
// Drop-in video upload field for React forms. Runs client-side NSFW
// moderation before letting the parent form treat the file as valid.
//
// Example usage inside any form:
//
//   function MyForm() {
//     const [video, setVideo] = useState(null);
//     const [videoIsSafe, setVideoIsSafe] = useState(false);
//
//     return (
//       <form onSubmit={handleSubmit}>
//         <VideoUploadField
//           onVideoAccepted={(file) => { setVideo(file); setVideoIsSafe(true); }}
//           onVideoRejected={() => { setVideo(null); setVideoIsSafe(false); }}
//         />
//         <button type="submit" disabled={!videoIsSafe}>Submit</button>
//       </form>
//     );
//   }

import { useVideoModeration } from "../../hooks/useVideoModeration";



const STATUS_LABEL = {
  idle: "",
  "loading-model": "Loading moderation model...",
  extracting: "Reading video...",
  checking: "Scanning video content...",
  done: "",
  error: "",
};

export default function VideoUploadField({
  onVideoAccepted,
  onVideoRejected,
  label = "Upload video",
}) {
  const { status, progress, result, error, checkVideo, reset } =
    useVideoModeration();

  const busy =
    status === "loading-model" ||
    status === "extracting" ||
    status === "checking";

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    reset();
    const outcome = await checkVideo(file);

    if (outcome.safe) {
      onVideoAccepted?.(file);
    } else {
      onVideoRejected?.(outcome);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label style={{ fontWeight: 500 }}>{label}</label>

      <input
        type="file"
        accept="video/*"
        onChange={handleFileChange}
        disabled={busy}
      />

      {busy && (
        <div style={{ fontSize: 14, color: "#555" }}>
          {STATUS_LABEL[status]} {progress > 0 ? `${progress}%` : ""}
        </div>
      )}

      {status === "done" && result?.safe && (
        <div style={{ fontSize: 14, color: "#1a7f37" }}>
          ✓ Video passed content check ({result.framesChecked} frames
          scanned)
        </div>
      )}

      {status === "done" && !result?.safe && (
        <div style={{ fontSize: 14, color: "#c0392b" }}>
          ✗ This video was flagged for explicit content and can't be
          uploaded. If you believe this is a mistake, contact support.
        </div>
      )}

      {status === "error" && (
        <div style={{ fontSize: 14, color: "#c0392b" }}>
          Couldn't process this video: {error}. Please try a different
          file.
        </div>
      )}
    </div>
  );
}