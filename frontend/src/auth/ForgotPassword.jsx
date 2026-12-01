// // import React, { useState } from "react";
// // import { motion } from "motion/react";

// // import { GetbaseUrl_Url } from "../api";

// // export default function ForgotPassword({ onBack }) {
// //   const [email, setEmail] = useState("");
// //   const [emailError, setEmailError] = useState("");
// //   const [message, setMessage] = useState("");
// //   const [loading, setLoading] = useState(false);

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     setEmailError("");
// //     setMessage("");

// //     const trimmedEmail = email.trim();

// //     // Required validation
// //     if (!trimmedEmail) {
// //       setEmailError("Please enter your email address.");
// //       return;
// //     }

// //     // Email validation
// //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// //     if (!emailRegex.test(trimmedEmail)) {
// //       setEmailError("Please enter a valid email address.");
// //       return;
// //     }

// //     setLoading(true);

// //     try {
// //       // Get API URL first
// //       const apiUrl = GetbaseUrl_Url("user-forgot-password");

// //       console.log("FORGOT PASSWORD API URL:", apiUrl);

// //       console.log(
// //         "RESET API URL:",
// //         GetbaseUrl_Url("user-forgot-password")
// //       );

// //       const response = await fetch(
// //         GetbaseUrl_Url("user-forgot-password"),
// //         {
// //           method: "POST",
// //           headers: {
// //             "Content-Type": "application/json",
// //             Accept: "application/json",
// //           },
// //           body: JSON.stringify({
// //             postdata: {
// //               email: trimmedEmail
// //             }
// //           })
// //         }
// //       );
// //       // Read response as text first
// //       const text = await response.text();

// //       console.log("RESET API STATUS:", response.status);
// //       console.log("RESET API RESPONSE:", text);

// //       let data;

// //       try {
// //         data = JSON.parse(text);
// //       } catch (error) {
// //         throw new Error(
// //           `Server returned an invalid response. Status: ${response.status}`
// //         );
// //       }

// //       if (data.success) {
// //         setMessage(
// //           data.message ||
// //           "Password reset instructions have been sent to your email."
// //         );

// //         setEmail("");
// //       } else {
// //         setEmailError(
// //           data.message || "Unable to reset password."
// //         );
// //       }
// //     } catch (error) {
// //       console.error("Forgot password error:", error);

// //       setEmailError(
// //         error.message ||
// //         "Unable to connect to the server. Please try again."
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, scale: 0.95 }}
// //       animate={{ opacity: 1, scale: 1 }}
// //       className="p-6 h-full flex flex-col justify-center bg-[#F8FAFC]"
// //     >
// //       <div className="w-full max-w-md mx-auto">

// //         {/* Back */}
// //         <button
// //           type="button"
// //           onClick={onBack}
// //           className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full mb-6"
// //         >
// //           ← Back
// //         </button>

// //         {/* Heading */}
// //         <div className="text-center space-y-2 mb-8">
// //           <h2 className="text-2xl font-black text-slate-800">
// //             Forgot Password?
// //           </h2>

// //           <p className="text-xs text-slate-500 font-semibold">
// //             Enter your registered email address and we'll
// //             send you a password reset link.
// //           </p>
// //         </div>

// //         {/* Form */}
// //         <form onSubmit={handleSubmit} className="space-y-4">

// //           {/* Email */}
// //           <div className="space-y-1">
// //             <label className="text-xs font-bold text-slate-600">
// //               Email *
// //             </label>

// //             <input
// //               type="email"
// //               name="email"
// //               required
// //               autoComplete="email"
// //               placeholder="Enter your registered email"
// //               value={email}
// //               onChange={(e) => {
// //                 setEmail(e.target.value);
// //                 setEmailError("");
// //                 setMessage("");
// //               }}
// //               className="w-full bg-white border border-slate-200 rounded-2xl py-3 px-4 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]"
// //             />
// //           </div>

// //           {/* Error */}
// //           {emailError && (
// //             <p className="text-red-500 text-xs font-semibold">
// //               {emailError}
// //             </p>
// //           )}

// //           {/* Success */}
// //           {message && (
// //             <p className="text-green-600 text-xs font-semibold">
// //               {message}
// //             </p>
// //           )}

// //           {/* Submit */}
// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="w-full bg-indigo-600 text-white font-extrabold text-sm py-4 rounded-2xl shadow-md active:scale-95 transition-all disabled:opacity-60"
// //           >
// //             {loading ? "Sending..." : "Reset Password →"}
// //           </button>
// //         </form>

// //         {/* Login */}
// //         <div className="text-center text-xs text-slate-400 font-semibold mt-6">
// //           Remember your password?{" "}

// //           <button
// //             type="button"
// //             onClick={onBack}
// //             className="text-[#5B5FEF] font-bold hover:underline"
// //           >
// //             Sign In
// //           </button>
// //         </div>

// //       </div>
// //     </motion.div>
// //   );
// // }

// import React, { useState } from "react";
// import { motion } from "motion/react";
// import { z } from "zod";
// import { ArrowLeft, Mail, MailCheck } from "lucide-react";

// import { GetbaseUrl_Url } from "../api";
// import Input from "../components/forms/Input";
// import Button from "../components/ui/Button";

// const forgotSchema = z.object({
//   email: z
//     .string({ required_error: "Email is required" })
//     .trim()
//     .min(1, "Email is required")
//     .email("Please enter a valid email address"),
// });

// export default function ForgotPassword({ onBack, onLogin }) {
//   const [email, setEmail] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [sent, setSent] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     const result = forgotSchema.safeParse({ email });
//     if (!result.success) {
//       setError(result.error.issues[0].message);
//       return;
//     }

//     setLoading(true);
//     try {
//       // TODO: replace "forgotpassword" with your real endpoint name
//       const response = await fetch(GetbaseUrl_Url("forgotpassword"), {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({ email: email.trim() }),
//       });

//       const data = await response.json();
//       if (
//         data.success === true ||
//         data.status === true ||
//         data.status === "success"
//       ) {
//         setSent(true);
//       } else {
//         setError(data.message || "Unable to send reset link.");
//       }
//     } catch (err) {
//       console.error("FORGOT PASSWORD ERROR:", err);
//       setError("Unable to connect to server.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 8 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="h-full flex flex-col bg-surface-muted overflow-y-auto no-scrollbar p-4 sm:p-6 text-content-primary select-none"
//     >
//       {/* BACK BUTTON (top) */}
//       <button
//         type="button"
//         onClick={onBack}
//         className="inline-flex items-center gap-1.5 w-fit min-h-9 px-3 py-1.5 rounded-full bg-surface border border-border text-body-3 font-semibold text-content-secondary hover:text-content-primary hover:border-border-hover transition-colors cursor-pointer"
//       >
//         <ArrowLeft size={14} />
//         <span>Back</span>
//       </button>

//       {/* CONTENT */}
//       <div className="flex-1 flex flex-col justify-center w-full max-w-md mx-auto py-6">
//         {/* Icon badge */}
//         <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft ring-8 ring-primary-halo">
//           {sent ? (
//             <MailCheck size={28} className="text-content-brand" />
//           ) : (
//             <Mail size={28} className="text-content-brand" />
//           )}
//         </div>

//         {/* Heading */}
//         <div className="text-center mb-5 space-y-1">
//           <h1>{sent ? "Check your email" : "Forgot Password?"}</h1>
//           <p className="text-body-2 text-content-secondary">
//             {sent
//               ? `We've sent a password reset link to ${email.trim()}.`
//               : "Enter your registered email address and we'll send you a password reset link."}
//           </p>
//         </div>

//         {/* Card */}
//         <div className="card space-y-4">
//           {sent ? (
//             <>
//               <Button
//                 type="button"
//                 title="Back to Sign In"
//                 variant="primary"
//                 size="lg"
//                 onClick={onLogin}
//                 fullWidth
//               />
//               <p className="text-center text-body-3 text-content-muted">
//                 Didn't get it? Check your spam folder or{" "}
//                 <button
//                   type="button"
//                   onClick={() => setSent(false)}
//                   className="btn-text text-body-3"
//                 >
//                   try again
//                 </button>
//               </p>
//             </>
//           ) : (
//             <form onSubmit={handleSubmit} noValidate className="space-y-4">
//               <Input
//                 type="email"
//                 label="Email"
//                 placeholder="Enter your registered email"
//                 autoComplete="email"
//                 value={email}
//                 onChange={(e) => {
//                   setEmail(e.target.value);
//                   if (error) setError("");
//                 }}
//                 error={error}
//                 showCount={false}
//                 required
//               />

//               <Button
//                 type="submit"
//                 title="Send Reset Link →"
//                 variant="primary"
//                 size="lg"
//                 isLoading={loading}
//                 fullWidth
//               />
//             </form>
//           )}
//         </div>

//         {/* Footer */}
//         {!sent && (
//           <p className="mt-5 text-center text-body-3 text-content-secondary font-medium">
//             Remember your password?{" "}
//             <button
//               type="button"
//               onClick={onLogin}
//               className="btn-text text-body-3 hover:underline"
//             >
//               Sign In
//             </button>
//           </p>
//         )}
//       </div>
//     </motion.div>
//   );
// }
import React, { useState } from "react";
import { motion } from "motion/react";
import { z } from "zod";
import { ArrowLeft, Mail, MailCheck } from "lucide-react";

import { GetbaseUrl_Url } from "../api";
import Input from "../components/forms/Input";
import Button from "../components/ui/Button";

const forgotSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});

export default function ForgotPassword({ onBack, onLogin }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = forgotSchema.safeParse({ email });
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    setLoading(true);
    try {
      // TODO: replace "forgotpassword" with your real endpoint name
      const response = await fetch(GetbaseUrl_Url("forgotpassword"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();
      if (
        data.success === true ||
        data.status === true ||
        data.status === "success"
      ) {
        setSent(true);
      } else {
        setError(data.message || "Unable to send reset link.");
      }
    } catch (err) {
      console.error("FORGOT PASSWORD ERROR:", err);
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full flex flex-col overflow-hidden bg-neutral-bg px-4 pt-3 pb-4 font-display text-neutral-dark select-none"
    >
      {/* BACK BUTTON - pinned to the very top */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex shrink-0 items-center gap-1.5 w-fit px-3 py-1.5 rounded-full bg-neutral-white border border-neutral-light text-body-3 font-semibold text-neutral-gray hover:text-neutral-dark hover:border-neutral-border-hover transition-colors cursor-pointer"
      >
        <ArrowLeft size={14} />
        <span>Back</span>
      </button>

      {/* CONTENT - centered in the remaining space, no scroll */}
      <div className="flex-1 min-h-0 flex flex-col justify-center w-full max-w-md mx-auto">
        {/* Icon badge */}
        <div className="mx-auto mb-3 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-soft ring-8 ring-primary-halo">
          {sent ? (
            <MailCheck size={24} className="text-primary-purple" />
          ) : (
            <Mail size={24} className="text-primary-purple" />
          )}
        </div>

        {/* Heading */}
        <div className="text-center mb-4 space-y-1">
          <h1 className="text-h1 font-bold text-neutral-dark">
            {sent ? "Check your email" : "Forgot Password?"}
          </h1>
          <p className="text-body-2 text-neutral-gray">
            {sent
              ? `We've sent a password reset link to ${email.trim()}.`
              : "Enter your registered email address and we'll send you a password reset link."}
          </p>
        </div>

        {/* Card */}
        <div className="card space-y-3">
          {sent ? (
            <>
              <Button
                type="button"
                title="Back to Sign In"
                variant="primary"
                size="lg"
                onClick={onLogin}
                fullWidth
              />
              <p className="text-center text-body-3 text-neutral-gray">
                Didn't get it? Check spam or{" "}
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-body-3 font-semibold text-primary-purple hover:underline cursor-pointer"
                >
                  try again
                </button>
              </p>
            </>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              autoComplete="off"
              className="space-y-3"
            >
              <Input
                type="email"
                label="Email"
                placeholder="Enter your registered email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                error={error}
                showCount={false}
                required
              />

              <Button
                type="submit"
                title="Send Reset Link →"
                variant="primary"
                size="lg"
                isLoading={loading}
                fullWidth
              />
            </form>
          )}
        </div>

        {/* Footer */}
        {!sent && (
          <p className="mt-4 text-center text-body-3 font-medium text-neutral-gray">
            Remember your password?{" "}
            <button
              type="button"
              onClick={onLogin}
              className="text-body-3 font-bold text-primary-purple hover:underline cursor-pointer"
            >
              Sign In
            </button>
          </p>
        )}
      </div>
    </motion.div>
  );
}
