
import React, { useState } from "react";
import { motion } from "motion/react";
// import { TriggerLogout } from "../Frontapi";


export default function SignOut({
  onCancel,
  onSignedOut,
}) {
  const [signOutLoading, setSignOutLoading] = useState(false);

  const handleSignOut = async () => {
    if (signOutLoading) return;

    setSignOutLoading(true);

    try {
      // Call existing logout logic
      TriggerLogout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      // Clear authentication information
      localStorage.removeItem("AKuserId");
      localStorage.removeItem("AKusertype");
      localStorage.removeItem("AKusername");
      localStorage.removeItem("AKcountsupdated");
      localStorage.removeItem("AKreferralcode");
      localStorage.removeItem("termsReloaded");
      localStorage.removeItem("dashboardReloaded");

      // Clear temporary registration information
      sessionStorage.removeItem("registerEmail");
      sessionStorage.removeItem("registerPassword");

      // Tell App.jsx that logout is complete
      if (onSignedOut) {
        onSignedOut();
      }

      setSignOutLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", duration: 0.4 }}
      className="bg-white/95 backdrop-blur-md rounded-[32px] w-full max-w-sm p-6 text-center space-y-6 shadow-2xl border border-white/20"
    >
      {/* Mascot */}
      <div className="text-5xl">
        🐶
      </div>

      {/* Message */}
      <div className="space-y-2">
        <h3 className="text-2xl font-black text-slate-900 tracking-tight">
          Leaving Already?
        </h3>

        <p className="text-xs text-slate-500 font-bold leading-relaxed">
          We'll miss you, buddy! Your streak fire 🔥 is burning bright.
          Stay & learn to earn more stars!
        </p>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-2 gap-3.5 pt-2">

        {/* Stay */}
        <button
          type="button"
          onClick={onCancel}
          disabled={signOutLoading}
          className="bg-[#5B5FEF] hover:bg-indigo-600 text-white font-black text-xs py-4 px-4 rounded-2xl shadow-[0_4px_0_#4338ca] hover:shadow-[0_2px_0_#4338ca] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          Stay & Learn 🚀
        </button>

        {/* Sign Out */}
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signOutLoading}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs py-4 px-4 rounded-2xl border-b-4 border-slate-300 hover:translate-y-[1px] active:translate-y-[3px] active:border-b-0 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {signOutLoading
            ? "Signing Out..."
            : "Sign Out 👋"}
        </button>

      </div>
    </motion.div>
  );
}

