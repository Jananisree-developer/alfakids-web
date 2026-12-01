

import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";

// Reusable UI Components
import { Input } from "../components/forms/Input";
import { Button } from "../components/ui/Button";
import { GetbaseUrl_Url } from "../api";

export default function Login({
  onBack,
  onRegister,
  onForgotPassword,
  onLoginSuccess,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);

    try {
      const response = await fetch(GetbaseUrl_Url("userlogin"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          postdata: {
            email: email.trim(),
            password: password,
          },
        }),
      });

      const data = await response.json();

      if (data.success) {
        const user = data.data;

        // Store session tokens
        localStorage.setItem("AKuserId", user._id);
        localStorage.setItem("AKusertype", user.usertype);
        localStorage.setItem("AKusername", user.username || "");
        localStorage.setItem("AKuserEmail", user.email || email.trim());

        if (onLoginSuccess) {
          onLoginSuccess(user);
        }
      } else {
        setLoginError(data.message || "Invalid email or password.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("Unable to connect to server. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative h-full flex flex-col justify-between bg-neutral-dark text-neutral-white select-none font-display"
    >
      {/* 1. Header Media / Hero Cover */}
      <div className="relative h-2/5 overflow-hidden flex items-center justify-center p-6 bg-gradient-to-b from-primary-purple to-neutral-dark shrink-0">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="absolute top-4 left-4 text-caption font-bold text-neutral-white bg-neutral-white/10 hover:bg-neutral-white/20 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 transition-all cursor-pointer z-10"
        >
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>

        {/* Floating Hero Visual Cards */}
        <div className="relative w-36 h-48 rounded-[24px] overflow-hidden shadow-2xl border-2 border-neutral-white/30 transform rotate-[-6deg] translate-x-4">
          <img
            src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&auto=format&fit=crop&q=80"
            alt="art"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute w-36 h-48 rounded-[24px] overflow-hidden shadow-2xl border-2 border-neutral-white transform rotate-[4deg] translate-y-4">
          <img
            src="https://images.unsplash.com/photo-1630830844072-b7ad174db3bc?q=80&w=1043&auto=format&fit=crop"
            alt="kids"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* 2. Login Sheet Container */}
      <div className="bg-neutral-white text-neutral-dark rounded-t-[36px] flex-1 p-6 space-y-4 flex flex-col justify-between shadow-2xl">
        <div className="space-y-4">
          {/* Top Sheet Pill Handle */}
          <div className="w-12 h-1 bg-neutral-light rounded-full mx-auto" />

          {/* Capsule Tab Router (Sign Up / Sign In) */}
          <div className="bg-neutral-bg p-1.5 rounded-full flex items-center">
            <button
              type="button"
              onClick={onRegister}
              className="flex-1 py-2 text-input-label font-bold text-neutral-gray hover:text-neutral-dark rounded-full transition-all text-center cursor-pointer"
            >
              Sign Up
            </button>
            <button
              type="button"
              className="flex-1 py-2 text-input-label font-bold text-neutral-white bg-primary-purple rounded-full shadow-md shadow-primary-purple/25 transition-all text-center cursor-pointer"
            >
              Sign In
            </button>
          </div>

          {/* Header Title */}
          <div className="text-center space-y-1">
            <h2 className="text-h2 font-black text-neutral-dark">Sign In</h2>
            <p className="text-body-3 text-neutral-gray font-medium">
              Ready to enter the kids learning zone?
            </p>
          </div>

          {/* Form with Your Reusable Input Components */}
          <form onSubmit={handleLoginSubmit} className="space-y-3">
            {/* Email Field */}
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-4 h-4 text-neutral-placeholder" />}
              showCount={false}
              required
            />

            {/* Password Field with Eye Toggle */}
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock className="w-4 h-4 text-neutral-placeholder" />}
                showCount={false}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-placeholder hover:text-neutral-dark transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Server Error Message */}
            {loginError && (
              <p className="text-status-error text-error font-medium ml-1">
                • {loginError}
              </p>
            )}

            {/* Reusable Primary Button */}
            <div className="pt-2">
              <Button
                type="submit"
                title="Sign In"
                variant="primary"
                size="lg"
                isLoading={loginLoading}
                fullWidth
              />
            </div>
                    <div className="text-center pb-2">
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-primary-purple text-body-2 hover:underline"
          >
            Forgot Password?
          </button>
        </div>
          </form>
        </div>

        {/* Forgot Password Link */}

      </div>
    </motion.div>
  );
}
