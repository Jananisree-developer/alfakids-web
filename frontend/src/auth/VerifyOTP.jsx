
import React, { useState } from "react";
import { motion } from "motion/react";
import { KeyRound, ArrowRight } from "lucide-react";

import { GetbaseUrl_Url } from "../api";

export default function VerifyOTP({
    email,
    onBack,
    onVerified
}) {
    const [otp, setOtp] = useState("");

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const [message, setMessage] =
        useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        if (!email) {
            setError(
                "Email information is missing. Please start again."
            );
            return;
        }

        if (!otp.trim()) {
            setError("Please enter the OTP.");
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            setError(
                "Please enter the 6-digit OTP."
            );
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                GetbaseUrl_Url("user-reset-password"),
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                        Accept:
                            "application/json"
                    },

                    body: JSON.stringify({
                        postdata: {
                            email: email,
                            otp: otp
                        }
                    })
                }
            );

            const text =
                await response.text();

            let data;

            try {
                data = JSON.parse(text);
            } catch {
                throw new Error(
                    "Server returned an invalid response."
                );
            }

            if (data.success) {
                setMessage(
                    data.message ||
                    "OTP verified successfully."
                );

                const token =
                    data.data?.token;

                if (!token) {
                    setError(
                        "OTP verified, but reset token was not received."
                    );
                    return;
                }

                setTimeout(() => {
                    if (onVerified) {
                        onVerified(token);
                    }
                }, 500);

            } else {
                setError(
                    data.message ||
                    "Invalid OTP."
                );
            }

        } catch (error) {
            console.error(
                "Verify OTP error:",
                error
            );

            setError(
                error.message ||
                "Unable to verify OTP."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{
                opacity: 0,
                scale: 0.95
            }}
            animate={{
                opacity: 1,
                scale: 1
            }}
            className="p-6 h-full flex flex-col justify-center bg-[#F8FAFC]"
        >

            <button
                type="button"
                onClick={onBack}
                disabled={loading}
                className="self-start text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full mb-6"
            >
                ← Back
            </button>

            <div className="text-center space-y-2 mb-8">

                <div className="mx-auto w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center mb-4">
                    <KeyRound
                        size={26}
                        className="text-indigo-600"
                    />
                </div>

                <h2 className="text-2xl font-black text-slate-800">
                    Verify OTP
                </h2>

                <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    Enter the 6-digit verification
                    code sent to
                </p>

                <p className="text-xs text-indigo-600 font-bold break-all">
                    {email}
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-4"
            >

                <div className="space-y-1">

                    <label className="text-xs font-bold text-slate-600">
                        Verification Code *
                    </label>

                    <div className="relative">

                        <KeyRound
                            size={16}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            required
                            autoComplete="one-time-code"
                            placeholder="123456"
                            value={otp}
                            onChange={(e) => {
                                const value =
                                    e.target.value
                                        .replace(
                                            /\D/g,
                                            ""
                                        )
                                        .slice(
                                            0,
                                            6
                                        );

                                setOtp(value);
                                setError("");
                            }}
                            className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-11 pr-4 text-center tracking-[0.5em] text-lg font-black focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]"
                        />

                    </div>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                        <p className="text-red-500 text-xs font-semibold">
                            {error}
                        </p>
                    </div>
                )}

                {message && (
                    <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3">
                        <p className="text-green-600 text-xs font-semibold">
                            {message}
                        </p>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={
                        loading ||
                        otp.length !== 6
                    }
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm py-4 rounded-2xl shadow-md active:scale-95 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                >
                    {loading
                        ? "Verifying..."
                        : "Verify OTP"}

                    {!loading && (
                        <ArrowRight size={17} />
                    )}
                </button>

            </form>

        </motion.div>
    );
}

