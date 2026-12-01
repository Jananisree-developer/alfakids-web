
import React, { useState } from "react";
import { motion } from "motion/react";
import { LockKeyhole, Eye, EyeOff, ArrowRight } from "lucide-react";

import { GetbaseUrl_Url } from "../api";

export default function ResetPassword({
  token,
  onSuccess,
  onBack,
}) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // -------------------------
    // Required validation
    // -------------------------
    if (!password.trim()) {
      setError("Please enter your new password.");
      return;
    }

    if (!confirmPassword.trim()) {
      setError("Please confirm your new password.");
      return;
    }

    // -------------------------
    // Password match
    // -------------------------
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // -------------------------
    // Token validation
    // -------------------------
    if (!token) {
      setError(
        "Your password reset link is invalid or expired."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        GetbaseUrl_Url("update-password"),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            postdata: {
              token: resetToken,
              password: password,
            },
          }),
        }
      );

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch (parseError) {
        throw new Error(
          "Server returned an invalid response."
        );
      }

      if (data.success) {
        setSuccess(
          data.message ||
            "Password updated successfully."
        );

        setPassword("");
        setConfirmPassword("");

        // Give user a moment to see success message
        setTimeout(() => {
          if (onSuccess) {
            onSuccess();
          }
        }, 1500);
      } else {
        setError(
          data.message ||
            "Unable to update your password."
        );
      }
    } catch (error) {
      console.error(
        "Reset password error:",
        error
      );

      setError(
        error.message ||
          "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.95,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      className="p-6 h-full flex flex-col justify-center bg-[#F8FAFC]"
    >
      {/* Back */}
      <button
        type="button"
        onClick={onBack}
        disabled={loading}
        className="self-start text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full mb-6 disabled:opacity-50"
      >
        ← Back
      </button>

      {/* Heading */}
      <div className="text-center space-y-2 mb-8">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center mb-4">
          <LockKeyhole
            size={26}
            className="text-indigo-600"
          />
        </div>

        <h2 className="text-2xl font-black text-slate-800">
          Reset Password
        </h2>

        <p className="text-xs text-slate-500 font-semibold leading-relaxed">
          Create a new password for your account.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        {/* New password */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-600">
            New Password *
          </label>

          <div className="relative">
            <LockKeyhole
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              required
              autoComplete="new-password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-11 pr-12 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {showPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}
            </button>
          </div>
        </div>

        {/* Confirm password */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-600">
            Confirm Password *
          </label>

          <div className="relative">
            <LockKeyhole
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              name="confirmPassword"
              required
              autoComplete="new-password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(
                  e.target.value
                );
                setError("");
              }}
              className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-11 pr-12 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {showConfirmPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
            <p className="text-red-500 text-xs font-semibold">
              {error}
            </p>
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3">
            <p className="text-green-600 text-xs font-semibold">
              {success}
            </p>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm py-4 rounded-2xl shadow-md active:scale-95 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading
            ? "Saving Password..."
            : "Save Password"}

          {!loading && (
            <ArrowRight size={17} />
          )}
        </button>
      </form>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400 font-semibold mt-6">
        Remember your password?{" "}
        <button
          type="button"
          onClick={onBack}
          disabled={loading}
          className="text-[#5B5FEF] font-bold hover:underline"
        >
          Sign In
        </button>
      </div>
    </motion.div>
  );
}

