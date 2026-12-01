import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

import { GetbaseUrl_Url } from "../api";
import Select from "../components/forms/Select";

export default function TeacherRegister({
  onBack,
  onLogin,
  onRegisterSuccess,
}) {
  // =====================================================
  // REGISTER STATE
  // =====================================================

  const [registerUsername, setRegisterUsername] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [registerLastname, setRegisterLastname] = useState("");

  const [registerEmail, setRegisterEmail] = useState("");
  const [registerMobile, setRegisterMobile] = useState("");

  const [registerSchool, setRegisterSchool] = useState("");
  const [registerSubject, setRegisterSubject] = useState("");

  const [registerUniversity, setRegisterUniversity] = useState("");
  const [registerPincode, setRegisterPincode] = useState("");

  const [registerPassword, setRegisterPassword] = useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");

  // =====================================================
  // LOCATION
  // =====================================================

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  // =====================================================
  // OPTIONS
  // =====================================================

  const [schoolOptions, setSchoolOptions] = useState([]);
  const [subjectOptions, setSubjectOptions] = useState([]);

  const [schoolLoading, setSchoolLoading] = useState(false);
  const [subjectLoading, setSubjectLoading] = useState(false);

  // =====================================================
  // UI STATE
  // =====================================================

  const [registerError, setRegisterError] = useState("");
  const [registerLoading, setRegisterLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // =====================================================
  // ADD SCHOOL / SUBJECT
  // =====================================================

  const [showAddSchool, setShowAddSchool] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);

  const [newSchoolName, setNewSchoolName] = useState("");
  const [newSchoolPincode, setNewSchoolPincode] = useState("");

  const [newSubjectName, setNewSubjectName] = useState("");

  // =====================================================
  // LOAD DATA
  // =====================================================

  useEffect(() => {
    loadSchools();
    loadSubjects();
  }, []);

  // =====================================================
  // LOAD SCHOOLS
  // =====================================================

  const loadSchools = async () => {
    setSchoolLoading(true);
    setRegisterError("");

    try {
      const response = await fetch(GetbaseUrl_Url("getschools"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          postdata: {
            active: 1,
          },
        }),
      });

      const text = await response.text();

      console.log("SCHOOL RAW RESPONSE:", text);

      let data;

      try {
        data = JSON.parse(text);
      } catch (error) {
        throw new Error("Invalid school API response.");
      }

      console.log("SCHOOL RESPONSE:", data);

      if (data.success === true && Array.isArray(data.data)) {
        const options = data.data.map((item) => ({
          value: item._id,
          label: item.pincode ? `${item.name} - ${item.pincode}` : item.name,
        }));

        setSchoolOptions(options);
      } else {
        setSchoolOptions([]);
      }
    } catch (error) {
      console.error("SCHOOL LOAD ERROR:", error);

      setSchoolOptions([]);

      setRegisterError("Unable to load schools.");
    } finally {
      setSchoolLoading(false);
    }
  };

  // =====================================================
  // LOAD SUBJECTS
  // =====================================================

  const loadSubjects = async () => {
    setSubjectLoading(true);

    try {
      const response = await fetch(GetbaseUrl_Url("getsubjects"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          postdata: {
            active: 1,
          },
        }),
      });

      const text = await response.text();

      console.log("SUBJECT RAW RESPONSE:", text);

      let data;

      try {
        data = JSON.parse(text);
      } catch (error) {
        throw new Error("Invalid subject API response.");
      }

      console.log("SUBJECT RESPONSE:", data);

      if (data.success === true && Array.isArray(data.data)) {
        const options = data.data.map((item) => ({
          value: item._id,
          label: item.name,
        }));

        setSubjectOptions(options);
      } else {
        setSubjectOptions([]);
      }
    } catch (error) {
      console.error("SUBJECT LOAD ERROR:", error);

      setSubjectOptions([]);

      setRegisterError("Unable to load subjects.");
    } finally {
      setSubjectLoading(false);
    }
  };

  // =====================================================
  // MOBILE
  // =====================================================

  const handleMobileChange = (value) => {
    const numbersOnly = value.replace(/\D/g, "");

    if (numbersOnly.length <= 10) {
      setRegisterMobile(numbersOnly);
    }
  };

  // =====================================================
  // PINCODE
  // =====================================================

  const handlePincodeChange = (value) => {
    const numbersOnly = value.replace(/\D/g, "");

    if (numbersOnly.length <= 7) {
      setRegisterPincode(numbersOnly);
    }
  };

  // =====================================================
  // GET LOCATION
  // =====================================================

  // const getCurrentLocation = () => {
  //   if (!navigator.geolocation) {
  //     return;
  //   }

  //   navigator.geolocation.getCurrentPosition(
  //     (position) => {
  //       setLatitude(
  //         position.coords.latitude.toString()
  //       );

  //       setLongitude(
  //         position.coords.longitude.toString()
  //       );
  //     },
  //     (error) => {
  //       console.log(
  //         "LOCATION ERROR:",
  //         error.message
  //       );
  //     }
  //   );
  // };

  // =====================================================
  // REGISTER
  // =====================================================

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    setRegisterError("");

    // ===================================================
    // REQUIRED VALIDATION
    // ===================================================

    if (
      !registerUsername.trim() ||
      !registerName.trim() ||
      !registerLastname.trim() ||
      !registerEmail.trim() ||
      !registerMobile.trim() ||
      !registerSchool ||
      !registerSubject ||
      !registerUniversity.trim() ||
      !registerPincode.trim() ||
      !registerPassword ||
      !registerConfirmPassword
    ) {
      setRegisterError("Please fill in all required fields.");

      return;
    }

    // ===================================================
    // EMAIL
    // ===================================================

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(registerEmail.trim())) {
      setRegisterError("Please enter a valid email address.");

      return;
    }

    // ===================================================
    // MOBILE
    // ===================================================

    if (!/^\d{10}$/.test(registerMobile)) {
      setRegisterError("Please enter a valid 10-digit mobile number.");

      return;
    }

    // ===================================================
    // PINCODE
    // ===================================================

    if (!/^\d{4,7}$/.test(registerPincode)) {
      setRegisterError("Please enter a valid pincode.");

      return;
    }

    // ===================================================
    // PASSWORD
    // ===================================================

    if (registerPassword.length < 6) {
      setRegisterError("Password must contain at least 6 characters.");

      return;
    }

    // ===================================================
    // CONFIRM PASSWORD
    // ===================================================

    if (registerPassword !== registerConfirmPassword) {
      setRegisterError("Password and confirm password do not match.");

      return;
    }

    setRegisterLoading(true);

    try {
      // =================================================
      // TEACHER REGISTER PAYLOAD
      // =================================================

      const payload = {
        postdata: {
          email: registerEmail.trim().toLowerCase(),

          username: registerUsername.trim().toLowerCase(),

          name: registerName.trim(),

          lastname: registerLastname.trim(),

          mobile: registerMobile.trim(),

          // TEACHER SCHOOL
          school: registerSchool,

          // IMPORTANT:
          // TEACHER SUBJECT
          subject: registerSubject,

          // TEACHER UNIVERSITY
          university: registerUniversity.trim(),

          pincode: registerPincode.trim(),

          password: registerPassword,

          latitude: latitude || "",

          longitude: longitude || "",

          referred: localStorage.getItem("AKreferralcode") || null,

          // IMPORTANT
          // 1 = TEACHER
          usertype: 1,
        },
      };

      console.log("TEACHER REGISTER PAYLOAD:", payload);

      // =================================================
      // API
      // =================================================

      const response = await fetch(GetbaseUrl_Url("userregister"), {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(payload),
      });

      const text = await response.text();

      console.log("TEACHER REGISTER RAW RESPONSE:", text);

      // =================================================
      // JSON
      // =================================================

      let data;

      try {
        data = JSON.parse(text);
      } catch (error) {
        console.error("INVALID JSON:", text);

        throw new Error("Server returned an invalid response.");
      }

      console.log("TEACHER REGISTER RESPONSE:", data);

      // =================================================
      // SUCCESS
      // =================================================

      if (
        data.success === true ||
        data.status === true ||
        data.status === "success"
      ) {
        const userData = data.data;

        console.log("TEACHER CREATED:", userData);

        // -----------------------------------------------
        // SAVE USER INFORMATION
        // -----------------------------------------------

        if (userData) {
          localStorage.setItem("AKuserId", userData._id || "");

          localStorage.setItem("AKusername", userData.username || "");

          localStorage.setItem("AKusertype", userData.usertype || 1);
        }

        // -----------------------------------------------
        // TEMP LOGIN INFORMATION
        // -----------------------------------------------

        sessionStorage.setItem("registerEmail", registerEmail.trim());

        sessionStorage.setItem("registerPassword", registerPassword);

        // -----------------------------------------------
        // APP SUCCESS
        // -----------------------------------------------

        if (onRegisterSuccess) {
          onRegisterSuccess({
            email: registerEmail.trim(),
            user: userData,
          });
        }

        return;
      }

      // =================================================
      // BACKEND ERROR
      // =================================================

      setRegisterError(data.message || "Teacher registration failed.");
    } catch (error) {
      console.error("TEACHER REGISTER ERROR:", error);

      setRegisterError(error.message || "Unable to connect to server.");
    } finally {
      setRegisterLoading(false);
    }
  };

  // =====================================================
  // ADD SCHOOL
  // =====================================================

  const handleAddSchool = async () => {
    setRegisterError("");

    if (!newSchoolName.trim()) {
      setRegisterError("Please enter school name.");

      return;
    }

    if (!newSchoolPincode.trim()) {
      setRegisterError("Please enter school pincode.");

      return;
    }

    try {
      const response = await fetch(GetbaseUrl_Url("updateschool"), {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          postdata: {
            name: newSchoolName.trim(),

            pincode: newSchoolPincode.trim(),

            status: 1,
          },
        }),
      });

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Invalid add school response.");
      }

      console.log("ADD SCHOOL RESPONSE:", data);

      if (data.success === true) {
        const schoolData = data.data;

        if (!schoolData) {
          throw new Error("School created but no school data returned.");
        }

        const option = {
          value: schoolData._id,

          label: schoolData.pincode
            ? `${schoolData.name} - ${schoolData.pincode}`
            : schoolData.name,
        };

        // Add new school to dropdown
        setSchoolOptions((prev) => [...prev, option]);

        // Select new school
        setRegisterSchool(schoolData._id);

        // Clear add school form
        setNewSchoolName("");
        setNewSchoolPincode("");

        setShowAddSchool(false);

        setRegisterError("");
      } else {
        setRegisterError(data.message || "Unable to add school.");
      }
    } catch (error) {
      console.error("ADD SCHOOL ERROR:", error);

      setRegisterError(error.message || "Unable to add school.");
    }
  };

  // =====================================================
  // ADD SUBJECT
  // =====================================================

  const handleAddSubject = async () => {
    setRegisterError("");

    if (!newSubjectName.trim()) {
      setRegisterError("Please enter subject name.");

      return;
    }

    try {
      const response = await fetch(GetbaseUrl_Url("updatesubject"), {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          postdata: {
            name: newSubjectName.trim(),

            status: 1,
          },
        }),
      });

      const text = await response.text();

      console.log("ADD SUBJECT RAW RESPONSE:", text);

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Invalid add subject response.");
      }

      console.log("ADD SUBJECT RESPONSE:", data);

      if (data.success === true) {
        const subjectData = data.data;

        if (!subjectData) {
          throw new Error("Subject created but no subject data returned.");
        }

        // Create dropdown option
        const option = {
          value: subjectData._id,

          label: subjectData.name,
        };

        // Add to dropdown
        setSubjectOptions((prev) => [...prev, option]);

        // Select newly created subject
        setRegisterSubject(subjectData._id);

        // Clear input
        setNewSubjectName("");

        // Close add subject
        setShowAddSubject(false);

        setRegisterError("");

        console.log("NEW SUBJECT SELECTED:", option);
      } else {
        setRegisterError(data.message || "Unable to add subject.");
      }
    } catch (error) {
      console.error("ADD SUBJECT ERROR:", error);

      setRegisterError(error.message || "Unable to add subject.");
    }
  };

  // =====================================================
  // COMMON INPUT STYLE
  // =====================================================

  const inputClass =
    "w-full bg-white border border-slate-200 rounded-2xl py-3 px-4 text-xs font-semibold text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5B5FEF] focus:border-[#5B5FEF] transition-all";

  const labelClass = "text-xs font-bold text-slate-600";

  // =====================================================
  // ADD SCHOOL PAGE
  // =====================================================

  if (showAddSchool) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          x: 30,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        className="p-6 h-full flex flex-col bg-[#F8FAFC] overflow-y-auto"
      >
        <div className="w-full max-w-md mx-auto py-6">
          <button
            type="button"
            onClick={() => {
              setShowAddSchool(false);
              setRegisterError("");
            }}
            className="mb-5 text-xs font-bold text-slate-600 bg-slate-100 px-4 py-2 rounded-full"
          >
            ← Back to Teacher Registration
          </button>

          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
            <div className="mb-6">
              <div className="w-12 h-12 rounded-2xl bg-violet-100 flex items-center justify-center text-xl mb-4">
                🏫
              </div>

              <h2 className="text-2xl font-black text-slate-800">
                Add Your School
              </h2>

              <p className="text-xs text-slate-500 font-semibold mt-1">
                Can't find your school? Add it here.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className={labelClass}>School Name *</label>

                <input
                  type="text"
                  value={newSchoolName}
                  onChange={(e) => setNewSchoolName(e.target.value)}
                  placeholder="School name"
                  className={`${inputClass} mt-1.5`}
                />
              </div>

              <div>
                <label className={labelClass}>Pincode *</label>

                <input
                  type="text"
                  inputMode="numeric"
                  value={newSchoolPincode}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");

                    if (value.length <= 7) {
                      setNewSchoolPincode(value);
                    }
                  }}
                  placeholder="625021"
                  className={`${inputClass} mt-1.5`}
                />
              </div>

              {registerError && (
                <p className="text-xs font-bold text-red-500">
                  {registerError}
                </p>
              )}

              <button
                type="button"
                onClick={handleAddSchool}
                className="w-full bg-indigo-600 text-white font-extrabold text-sm py-4 rounded-2xl shadow-md active:scale-95 transition-all"
              >
                Add School
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // =====================================================
  // ADD SUBJECT PAGE
  // =====================================================

  if (showAddSubject) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          x: 30,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        className="p-6 h-full flex flex-col bg-[#F8FAFC] overflow-y-auto"
      >
        <div className="w-full max-w-md mx-auto py-6">
          <button
            type="button"
            onClick={() => {
              setShowAddSubject(false);
              setRegisterError("");
            }}
            className="mb-5 text-xs font-bold text-slate-600 bg-slate-100 px-4 py-2 rounded-full"
          >
            ← Back to Teacher Registration
          </button>

          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
            <div className="mb-6">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-xl mb-4">
                📚
              </div>

              <h2 className="text-2xl font-black text-slate-800">
                Add Your Subject
              </h2>

              <p className="text-xs text-slate-500 font-semibold mt-1">
                Can't find your subject? Add it here.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className={labelClass}>Subject Name *</label>

                <input
                  type="text"
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  placeholder="e.g. Mathematics"
                  className={`${inputClass} mt-1.5`}
                />
              </div>

              {registerError && (
                <p className="text-xs font-bold text-red-500">
                  {registerError}
                </p>
              )}

              <button
                type="button"
                onClick={handleAddSubject}
                className="w-full bg-indigo-600 text-white font-extrabold text-sm py-4 rounded-2xl shadow-md active:scale-95 transition-all"
              >
                Add Subject
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // =====================================================
  // MAIN TEACHER REGISTER PAGE
  // =====================================================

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
      className="p-6 h-full flex flex-col bg-[#F8FAFC] overflow-y-auto"
    >
      {/* BACK */}

      <button
        type="button"
        onClick={onBack}
        className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full w-fit"
      >
        ← Back
      </button>

      {/* CONTENT */}

      <div className="w-full max-w-md mx-auto py-6">
        {/* HEADER */}

        <div className="text-center space-y-1 mb-6">
          <h2 className="text-2xl font-black text-slate-800">
            Teacher Registration
          </h2>

          <p className="text-xs text-slate-500 font-semibold">
            Create your AlfaKidz educator account
          </p>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleRegisterSubmit}
          className="bg-white rounded-[2rem] p-5 sm:p-6 shadow-sm border border-slate-100 space-y-4"
        >
          {/* USERNAME */}

          <div className="space-y-1">
            <label className={labelClass}>Username *</label>

            <input
              type="text"
              required
              value={registerUsername}
              onChange={(e) =>
                setRegisterUsername(e.target.value.toLowerCase())
              }
              placeholder="alfakidz123"
              className={inputClass}
            />
          </div>

          {/* FIRST NAME */}

          <div className="space-y-1">
            <label className={labelClass}>First Name *</label>

            <input
              type="text"
              required
              value={registerName}
              onChange={(e) => setRegisterName(e.target.value)}
              placeholder="Alfa"
              className={inputClass}
            />
          </div>

          {/* LAST NAME */}

          <div className="space-y-1">
            <label className={labelClass}>Last Name *</label>

            <input
              type="text"
              required
              value={registerLastname}
              onChange={(e) => setRegisterLastname(e.target.value)}
              placeholder="Kidz"
              className={inputClass}
            />
          </div>

          {/* EMAIL */}

          <div className="space-y-1">
            <label className={labelClass}>Email *</label>

            <input
              type="email"
              required
              value={registerEmail}
              onChange={(e) => setRegisterEmail(e.target.value)}
              placeholder="teacher@example.com"
              className={inputClass}
            />
          </div>

          {/* MOBILE */}

          <div className="space-y-1">
            <label className={labelClass}>Mobile Number *</label>

            <input
              type="tel"
              required
              inputMode="numeric"
              value={registerMobile}
              onChange={(e) => handleMobileChange(e.target.value)}
              placeholder="9876543210"
              className={inputClass}
            />
          </div>

          {/* SCHOOL */}

          <div className="space-y-1">
            <Select
              label="School"
              placeholder={
                schoolLoading ? "Loading schools..." : "Select school"
              }
              options={schoolOptions}
              value={registerSchool}
              onChange={(val) => {
                setRegisterSchool(val || "");
              }}
              disabled={schoolLoading}
              required
            />

            <button
              type="button"
              onClick={() => {
                setRegisterError("");
                setShowAddSchool(true);
              }}
              className="mt-2 text-xs font-bold text-indigo-600 hover:underline"
            >
              + Can't find my school
            </button>
          </div>

          {/* SUBJECT */}

          <div className="space-y-1">
            <Select
              label="Subject"
              placeholder={
                subjectLoading ? "Loading subjects..." : "Select subject"
              }
              options={subjectOptions}
              value={registerSubject}
              onChange={(val) => {
                setRegisterSubject(val || "");
              }}
              disabled={subjectLoading}
              required
            />

            <button
              type="button"
              onClick={() => {
                setRegisterError("");
                setShowAddSubject(true);
              }}
              className="mt-2 text-xs font-bold text-indigo-600 hover:underline"
            >
              + Can't find my subject
            </button>
          </div>

          {/* UNIVERSITY */}

          <div className="space-y-1">
            <label className={labelClass}>University *</label>

            <input
              type="text"
              required
              value={registerUniversity}
              onChange={(e) => setRegisterUniversity(e.target.value)}
              placeholder="Madurai Kamaraj University"
              className={inputClass}
            />
          </div>

          {/* PINCODE */}

          <div className="space-y-1">
            <label className={labelClass}>Pincode *</label>

            <input
              type="text"
              required
              inputMode="numeric"
              value={registerPincode}
              onChange={(e) => handlePincodeChange(e.target.value)}
              placeholder="625021"
              className={inputClass}
            />
          </div>

          {/* PASSWORD */}

          <div className="space-y-1">
            <label className={labelClass}>Password *</label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={registerPassword}
                onChange={(e) => setRegisterPassword(e.target.value)}
                placeholder="Create a password"
                className={`${inputClass} pr-12`}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* CONFIRM PASSWORD */}

          <div className="space-y-1">
            <label className={labelClass}>Confirm Password *</label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                required
                minLength={6}
                value={registerConfirmPassword}
                onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className={`${inputClass} pr-12`}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500"
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* LOCATION */}

          {/* <button
            type="button"
            onClick={getCurrentLocation}
            className="text-xs font-bold text-slate-500 hover:text-indigo-600"
          >
            📍 Use my current location
          </button> */}

          {/* ERROR */}

          {registerError && (
            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
              <p className="text-red-500 text-xs font-bold">{registerError}</p>
            </div>
          )}

          {/* SUBMIT */}

          <button
            type="submit"
            disabled={registerLoading}
            className="w-full bg-indigo-600 text-white font-extrabold text-sm py-4 rounded-2xl shadow-md active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {registerLoading
              ? "Creating Teacher Account..."
              : "Create Teacher Account →"}
          </button>
        </form>

        {/* LOGIN */}

        <div className="text-center text-xs text-slate-400 font-semibold py-5">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onLogin}
            className="text-[#5B5FEF] font-bold hover:underline"
          >
            Sign In
          </button>
        </div>
      </div>
    </motion.div>
  );
}
