// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import ForgotPassword from "./ForgotPassword";
// import ResetPassword from "./ResetPassword";

// export default function PasswordResetFlow() {
//   const { token } = useParams();   // ✅ token from email link /reset-password/:token
//   const navigate  = useNavigate();

//   // If token exists in URL → go straight to step 2
//   const [step, setStep] = useState(token ? 2 : 1);
//   const [resetToken, setResetToken] = useState(token || "");

//   // Step 1 → email sent, show success, stay on step 1
//   const handleForgotSuccess = () => {
//     // Nothing to advance — user must click the email link
//     // ForgotPassword shows its own success message
//   };

//   // Step 2 → password updated → go to login
//   const handleResetSuccess = () => {
//     navigate("/login", { replace: true });
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
//       <div className="w-full max-w-md">

//         {/* Step 1 — Enter email, send reset link */}
//         {step === 1 && (
//           <ForgotPassword
//             onSuccess={handleForgotSuccess}
//             onBack={() => navigate("/login")}
//           />
//         )}

//         {/* Step 2 — Set new password using token from email link */}
//         {step === 2 && (
//           <ResetPassword
//             token={resetToken}
//             onSuccess={handleResetSuccess}
//             onBack={() => navigate("/login")}
//           />
//         )}

//       </div>
//     </div>
//   );
// }
import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPassword";

export default function PasswordResetFlow({ onBack, onLogin }) {
  const params = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Token from the email link: /reset-password/:token
  // (App.jsx is not inside a <Route path=":token">, so useParams alone returns nothing)
  const token =
    params.token || pathname.match(/^\/reset-password\/([^/]+)/)?.[1];

  // Use App's screen switcher; fall back to the router only if no prop is given
  const goToLogin = () => {
    if (onLogin) onLogin();
    else if (onBack) onBack();
    else navigate("/login", { replace: true });
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-neutral-bg">
      {token ? (
        <ResetPassword token={token} onSuccess={goToLogin} onBack={goToLogin} />
      ) : (
        <ForgotPassword onBack={goToLogin} onLogin={goToLogin} />
      )}
    </div>
  );
}
