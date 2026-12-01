import ResponsiveModal from "../Responsivemodal";

const FORM_ID = "create-challenge-form";

const TYPES = [
  { id: "Private", icon: "🔒", label: "Private" },
  { id: "Public", icon: "🌍", label: "Public" },
  { id: "Prize Winning", icon: "🏆", label: "Prize" },
];

const DURATIONS = ["24 Hours", "3 Days", "7 Days", "2 Weeks"];

// text-[16px] on mobile stops iOS Safari from zooming the page when an input is focused
const inputBase =
  "w-full rounded-xl border-none bg-[#F6F4FE] px-3 py-2.5 text-[16px] font-medium text-neutral-dark placeholder:text-neutral-placeholder focus:outline-none focus:ring-2 focus:ring-primary-purple/40 sm:text-sm";

export default function CreateChallengeModal({
  isOpen,
  onClose,
  onSubmit,
  isCreating = false,

  challengeType = "Prize Winning",
  setChallengeType,
  challengeTitle = "",
  setChallengeTitle,
  challengeDesc = "",
  setChallengeDesc,
  challengePrize = "",
  setChallengePrize,
  challengeRules = "",
  setChallengeRules,
  challengeDuration = "3 Days",
  setChallengeDuration,
  mediaPreview = null,
  setMediaPreview,
  mediaType = "image",
  setMediaType,
  friendsList = [],
  invitedFriends = [],
  setInvitedFriends,
}) {
  const toggleFriend = (friendId) =>
    setInvitedFriends((prev) =>
      prev.includes(friendId)
        ? prev.filter((x) => x !== friendId)
        : [...prev, friendId],
    );

  return (
    <ResponsiveModal
      isOpen={isOpen}
      onClose={onClose}
      titleIcon="✨"
      title="Create Challenge"
      subtitle="Set up your challenge and invite your friends!"
      footer={
        <button
          type="submit"
          form={FORM_ID}
          disabled={isCreating}
          className="w-full cursor-pointer rounded-[28px] bg-gradient-primary py-3.5 text-btn-lg text-white shadow-md transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isCreating ? "Creating challenge..." : "+ Create Challenge"}
        </button>
      }
    >
      <form id={FORM_ID} onSubmit={onSubmit} className="space-y-4 text-left">
        {/* Type */}
        <div className="space-y-1.5">
          <label className="text-h3">Challenge type *</label>
          <div className="grid grid-cols-3 gap-2">
            {TYPES.map((t) => {
              const active = challengeType === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setChallengeType(t.id)}
                  aria-pressed={active}
                  className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border p-2.5 transition-all ${
                    active
                      ? "border-primary-purple bg-primary-soft font-bold text-primary-purple"
                      : "border-transparent bg-[#F6F4FE] font-semibold text-neutral-gray"
                  }`}
                >
                  <span className="text-sm">{t.icon}</span>
                  <span className="text-body-3">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="ch-title" className="text-h3">
              Title *
            </label>
            <span className="text-caption text-neutral-placeholder">
              {challengeTitle.length}/60
            </span>
          </div>
          <input
            id="ch-title"
            type="text"
            required
            maxLength={60}
            placeholder="e.g. Best Sunrise Dance 💃"
            value={challengeTitle}
            onChange={(e) => setChallengeTitle(e.target.value)}
            className={inputBase}
          />
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="ch-desc" className="text-h3">
              Description *
            </label>
            <span className="text-caption text-neutral-placeholder">
              {challengeDesc.length}/300
            </span>
          </div>
          <textarea
            id="ch-desc"
            required
            maxLength={300}
            rows={3}
            placeholder="Describe your challenge..."
            value={challengeDesc}
            onChange={(e) => setChallengeDesc(e.target.value)}
            className={`${inputBase} resize-none`}
          />
        </div>

        {/* Prize (only for Prize Winning) */}
        {challengeType === "Prize Winning" && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="ch-prize" className="text-h3 text-primary-orange">
                Prize amount (INR ₹) *
              </label>
              <span className="text-caption font-semibold text-primary-orange">
                Required
              </span>
            </div>
            <input
              id="ch-prize"
              type="number"
              inputMode="numeric"
              required
              min="1"
              placeholder="e.g. 500"
              value={challengePrize}
              onChange={(e) => setChallengePrize(e.target.value)}
              className={`${inputBase} ring-1 ring-primary-orange/40`}
            />
          </div>
        )}

        {/* Media */}
        <div className="space-y-1.5">
          <label className="text-h3">Upload image / video</label>
          {mediaPreview ? (
            <div className="relative h-28 w-full overflow-hidden rounded-xl border border-primary-halo bg-neutral-bg">
              {mediaType === "video" ? (
                <video
                  src={mediaPreview}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={mediaPreview}
                  alt="Selected preview"
                  className="h-full w-full object-cover"
                />
              )}
              <button
                type="button"
                aria-label="Remove media"
                onClick={() => {
                  setMediaPreview(null);
                  setMediaType("image");
                }}
                className="absolute right-1.5 top-1.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-black/60 text-xs text-white hover:bg-black/80"
              >
                ✕
              </button>
            </div>
          ) : (
            <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-primary-purple/30 bg-[#F6F4FE] px-3 py-3 transition-colors hover:border-primary-purple">
              <span className="text-sm">📷</span>
              <span className="text-body-3 font-semibold text-neutral-gray">
                Tap to upload a photo or short video
              </span>
              <input
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setMediaType(
                    file.type.startsWith("video") ? "video" : "image",
                  );
                  setMediaPreview(URL.createObjectURL(file));
                }}
              />
            </label>
          )}
        </div>

        {/* Rules */}
        <div className="space-y-1.5">
          <label htmlFor="ch-rules" className="text-h3">
            Rules
          </label>
          <textarea
            id="ch-rules"
            rows={2}
            placeholder="e.g. 1. Be original  2. Under 30 seconds"
            value={challengeRules}
            onChange={(e) => setChallengeRules(e.target.value)}
            className={`${inputBase} resize-none`}
          />
        </div>

        {/* Duration */}
        <div className="space-y-1.5">
          <label className="text-h3">Duration</label>
          <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-4">
            {DURATIONS.map((dur) => {
              const active = challengeDuration === dur;
              return (
                <button
                  key={dur}
                  type="button"
                  onClick={() => setChallengeDuration(dur)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-xl border py-2 text-body-3 font-semibold transition-all ${
                    active
                      ? "border-primary-purple bg-primary-purple text-white"
                      : "border-transparent bg-[#F6F4FE] text-neutral-gray hover:bg-neutral-light"
                  }`}
                >
                  {dur}
                </button>
              );
            })}
          </div>
        </div>

        {/* Invite friends */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-h3">Invite friends</label>
            <span className="text-caption font-semibold text-primary-purple">
              {invitedFriends.length} selected
            </span>
          </div>

          <div className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 py-1">
            {friendsList.length === 0 ? (
              <p className="py-1 text-body-3 text-neutral-placeholder">
                No friends found
              </p>
            ) : (
              friendsList.map((f) => {
                const selected = invitedFriends.includes(f._id);
                return (
                  <button
                    key={f._id}
                    type="button"
                    onClick={() => toggleFriend(f._id)}
                    aria-pressed={selected}
                    className={`flex min-w-[64px] shrink-0 cursor-pointer flex-col items-center rounded-xl border p-2 transition-all ${
                      selected
                        ? "border-primary-purple bg-primary-soft"
                        : "border-neutral-light bg-white"
                    }`}
                  >
                    <span className="relative">
                      <img
                        src={
                          f.profilepicture ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            f.name || "User",
                          )}`
                        }
                        alt=""
                        className="h-9 w-9 rounded-full border border-neutral-light object-cover"
                      />
                      {selected && (
                        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary-purple text-[9px] font-black text-white">
                          ✓
                        </span>
                      )}
                    </span>
                    <span className="mt-1 max-w-[56px] truncate text-caption font-semibold text-neutral-dark">
                      {f.name || f.username}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </form>
    </ResponsiveModal>
  );
}
