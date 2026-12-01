import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { z } from "zod";
import { ArrowLeft, Eye, EyeOff, Camera } from "lucide-react";

// Central API & Components
import { GetbaseUrl_Url } from "../api";
import CustomDatePicker from "../components/CustomDatePicker";

// Central Shared Validators
import {
  firstNameValidator,
  lastNameValidator,
  mobileValidator,
  pincodeValidator,
  passwordValidator,
} from "../schemas/common.validator";
import Input from "../components/forms/Input";
import Button from "../components/ui/Button";
import Select from "../components/forms/Select";

// Zod Validation Schema
const studentRegisterSchema = z
  .object({
    username: z
      .string({ required_error: "Username is required" })
      .trim()
      .min(3, "Username must be at least 3 characters")
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers, and _",
      ),
    name: firstNameValidator,
    lastname: lastNameValidator,
    email: z
      .string({ required_error: "Email is required" })
      .trim()
      .email("Please enter a valid email address"),
    mobile: mobileValidator,
    school: z.string().min(1, "Please select your school"),
    standard: z.string().trim().min(1, "Standard / Grade is required"),
    pincode: pincodeValidator,
    password: passwordValidator,
    confirmPassword: z.string().min(1, "Please confirm your password"),
    dob: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function StudentRegister({
  onBack,
  onLogin,
  onRegisterSuccess,
}) {
  const [registerUsername, setRegisterUsername] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [registerLastname, setRegisterLastname] = useState("");
  const [registerDob, setRegisterDob] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerMobile, setRegisterMobile] = useState("");
  const [registerSchool, setRegisterSchool] = useState("");
  const [registerStandard, setRegisterStandard] = useState("");
  const [registerUniversity, setRegisterUniversity] = useState("");
  const [registerPincode, setRegisterPincode] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registerImage, setRegisterImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [registerLoading, setRegisterLoading] = useState(false);

  const [schoolOptions, setSchoolOptions] = useState([]);
  const [schoolLoading, setSchoolLoading] = useState(false);

  useEffect(() => {
    const loadSchools = async () => {
      setSchoolLoading(true);
      try {
        const response = await fetch(GetbaseUrl_Url("getschools"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ postdata: {} }),
        });

        const data = await response.json();
        if (data.success && Array.isArray(data.data)) {
          const options = data.data.map((school) => ({
            value: school._id,
            label: school.name,
          }));
          setSchoolOptions(options);
        } else {
          setSchoolOptions([]);
        }
      } catch (error) {
        console.error("SCHOOL ERROR:", error);
        setSchoolOptions([]);
      } finally {
        setSchoolLoading(false);
      }
    };

    loadSchools();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setRegisterImage(null);
      setImagePreview(null);
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    const maxSizeMB = 5;

    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        image: "Only JPG, PNG, or WEBP images allowed.",
      }));
      return;
    }

    if (file.size > maxSizeMB * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        image: `Max image size is ${maxSizeMB}MB.`,
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, image: undefined }));
    setRegisterImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const handleFieldChange = (field, setter, value) => {
    setter(value);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const validationResult = studentRegisterSchema.safeParse({
      username: registerUsername,
      name: registerName,
      lastname: registerLastname,
      dob: registerDob,
      email: registerEmail,
      mobile: registerMobile,
      school: registerSchool,
      standard: registerStandard,
      pincode: registerPincode,
      password: registerPassword,
      confirmPassword: registerConfirmPassword,
    });

    if (!validationResult.success) {
      const fieldErrors = {};
      validationResult.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0]] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setRegisterLoading(true);

    try {
      const formData = new FormData();
      formData.append("email", registerEmail.trim());
      formData.append("username", registerUsername.trim());
      formData.append("name", registerName.trim());
      formData.append("lastname", registerLastname.trim());
      formData.append("dob", registerDob || "");
      formData.append("mobile", registerMobile.trim());
      formData.append("school", registerSchool);
      formData.append("standard", registerStandard.trim());
      formData.append("university", registerUniversity.trim() || "");
      formData.append("password", registerPassword);
      formData.append("pincode", registerPincode.trim());
      formData.append("latitude", "");
      formData.append("longitude", "");
      formData.append("usertype", 2);
      formData.append("referred", "");

      if (registerImage) {
        formData.append("image", registerImage);
      }

      const response = await fetch(GetbaseUrl_Url("userregister"), {
        method: "POST",
        body: formData,
      });

      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        throw new Error("Server returned invalid response");
      }

      if (
        data.success === true ||
        data.status === true ||
        data.status === "success"
      ) {
        sessionStorage.setItem("registerEmail", registerEmail.trim());
        sessionStorage.setItem("registerPassword", registerPassword);

        if (onRegisterSuccess) {
          onRegisterSuccess({ email: registerEmail.trim() });
        }
        return;
      }

      setErrors({ form: data.message || "Registration failed." });
    } catch (error) {
      console.error("REGISTER ERROR:", error);
      setErrors({ form: error.message || "Unable to connect to server." });
    } finally {
      setRegisterLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 sm:p-5 h-full flex flex-col bg-[#F8FAFC] overflow-y-auto no-scrollbar font-display text-neutral-dark select-none"
    >
      {/* Back Button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-caption font-bold text-neutral-gray hover:text-neutral-dark bg-neutral-white border border-neutral-light px-3 py-1 rounded-full w-fit transition-all cursor-pointer mb-2"
      >
        <ArrowLeft size={13} />
        <span>Back</span>
      </button>

      <div className="w-full max-w-md mx-auto pb-6">
        {/* Title Header */}
        <div className="space-y-0.5 mb-3 text-left">
          <h2 className="text-h2 font-black text-neutral-dark tracking-tight">
            Create Student Account
          </h2>
          <p className=" text-body-2">
            Join AlfaKidz and start learning, creating and taking part in
            challenges.
          </p>
        </div>

        {/* Card Form */}
        <form
          onSubmit={handleRegisterSubmit}
          autoComplete="off"
          className="bg-neutral-white rounded-[22px] p-4 sm:p-5 shadow-sm border border-neutral-light space-y-3 text-left"
        >
          {/* PROFILE IMAGE */}
          <div className="flex flex-col items-center justify-center pt-1 pb-1">
            <label className="relative cursor-pointer group">
              <div className="w-20 h-20 rounded-full bg-neutral-bg border-2 border-dashed border-neutral-border-hover group-hover:border-primary-purple overflow-hidden flex items-center justify-center transition-colors">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-[11px] font-semibold text-neutral-gray group-hover:text-primary-purple text-center px-1">
                    + Add Photo
                  </span>
                )}
              </div>

              <div className="absolute bottom-0 right-0 bg-primary-purple text-neutral-white rounded-full w-6 h-6 flex items-center justify-center shadow-md">
                <Camera size={12} />
              </div>

              <input
                type="file"
                accept="image/png, image/jpeg, image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            <span className="text-caption font-bold text-primary-purple mt-1 cursor-pointer">
              {registerImage ? "Change photo" : "Upload photo"}
            </span>

            {errors.image && (
              <p className="text-status-error text-error font-medium mt-1">
                • {errors.image}
              </p>
            )}
          </div>

          {/* USERNAME */}
          <Input
            label="Username"
            placeholder="alfakidz123"
            value={registerUsername}
            onChange={(e) =>
              handleFieldChange("username", setRegisterUsername, e.target.value)
            }
            error={errors.username}
            showCount={false}
            required
          />

          {/* FIRST & LAST NAME */}
          <div className="grid grid-cols-2 gap-2.5">
            <Input
              label="First Name"
              placeholder="Alfa"
              value={registerName}
              onChange={(e) =>
                handleFieldChange("name", setRegisterName, e.target.value)
              }
              error={errors.name}
              showCount={false}
              required
            />
            <Input
              label="Last Name"
              placeholder="Kidz"
              value={registerLastname}
              onChange={(e) =>
                handleFieldChange(
                  "lastname",
                  setRegisterLastname,
                  e.target.value,
                )
              }
              error={errors.lastname}
              showCount={false}
              required
            />
          </div>

          {/* DATE OF BIRTH */}
          <div className="space-y-1">
            <label className="text-input-label font-semibold text-neutral-dark">
              Date of Birth
            </label>
            <CustomDatePicker
              value={registerDob}
              onChange={(dateStr) => setRegisterDob(dateStr)}
              placeholder="Select birth date"
            />
          </div>

          {/* EMAIL */}
          <Input
            type="email"
            label="Email"
            placeholder="alfa@kidz.com"
            value={registerEmail}
            onChange={(e) =>
              handleFieldChange("email", setRegisterEmail, e.target.value)
            }
            error={errors.email}
            showCount={false}
            required
          />

          {/* MOBILE NUMBER */}
          <Input
            type="tel"
            label="Mobile Number"
            placeholder="9876543210"
            maxLength={10}
            value={registerMobile}
            onChange={(e) =>
              handleFieldChange("mobile", setRegisterMobile, e.target.value)
            }
            error={errors.mobile}
            showCount={false}
            required
          />

          {/* SCHOOL CUSTOM DROPDOWN */}
          <Select
            label="School"
            placeholder={schoolLoading ? "Loading schools..." : "Select school"}
            options={schoolOptions}
            value={registerSchool}
            onChange={(val) =>
              handleFieldChange("school", setRegisterSchool, val)
            }
            disabled={schoolLoading}
            error={errors.school}
            required
          />

          {/* STANDARD & PINCODE */}
          <div className="grid grid-cols-2 gap-2.5">
            <Input
              label="Standard"
              placeholder="5"
              value={registerStandard}
              onChange={(e) =>
                handleFieldChange(
                  "standard",
                  setRegisterStandard,
                  e.target.value,
                )
              }
              error={errors.standard}
              showCount={false}
              required
            />
            <Input
              autoComplete="off"
              inputMode="numeric"
              label="Pincode"
              placeholder="625021"
              maxLength={6}
              value={registerPincode}
              onChange={(e) =>
                handleFieldChange("pincode", setRegisterPincode, e.target.value)
              }
              error={errors.pincode}
              showCount={false}
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              label="Password"
              autoComplete="new-password" 
              placeholder="Create a password"
              value={registerPassword}
              onChange={(e) =>
                handleFieldChange(
                  "password",
                  setRegisterPassword,
                  e.target.value,
                )
              }
              error={errors.password}
              showCount={false}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-[40px] text-neutral-placeholder hover:text-neutral-dark transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="relative">
            <Input
              type={showConfirmPassword ? "text" : "password"}
              label="Confirm Password"
              placeholder="Confirm password"
              value={registerConfirmPassword}
              onChange={(e) =>
                handleFieldChange(
                  "confirmPassword",
                  setRegisterConfirmPassword,
                  e.target.value,
                )
              }
              error={errors.confirmPassword}
              showCount={false}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-4 top-[40px] text-neutral-placeholder hover:text-neutral-dark transition-colors cursor-pointer"
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {/* General Form Error */}
          {errors.form && (
            <p className="text-status-error text-error font-medium text-center pt-1">
              • {errors.form}
            </p>
          )}

          {/* SUBMIT BUTTON */}
          <div className="pt-2">
            <Button
              type="submit"
              title="Continue →"
              variant="primary"
              size="lg"
              isLoading={registerLoading}
              fullWidth
            />
          </div>
        </form>
      </div>

      {/* Footer */}
      <div className="text-center text-caption text-neutral-gray font-medium pb-2">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onLogin}
          className="text-primary-purple font-bold hover:underline cursor-pointer"
        >
          Sign In
        </button>
      </div>
    </motion.div>
  );
}
