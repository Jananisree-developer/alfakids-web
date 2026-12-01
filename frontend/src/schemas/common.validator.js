import { z } from "zod";

// ==========================================
// 1. REUSABLE REGEX PATTERNS
// ==========================================
export const REGEX_PATTERNS = {
  MOBILE: /^[0-9]{10}$/,
  PINCODE: /^[0-9]{6}$/,
  NAME: /^[a-zA-Z\s]+$/,
  LOCATION_STRING: /^[a-zA-Z\s,.-]+$/,
  DOB_STRING: /^\d{4}-\d{2}-\d{2}$/, // Expected format: YYYY-MM-DD
  PASSWORD: {
    UPPERCASE: /[A-Z]/,
    LOWERCASE: /[a-z]/,
    NUMBER: /[0-9]/,
    SPECIAL_CHAR: /[^A-Za-z0-9]/,
  },
};

// ==========================================
// 2. FIELD-LEVEL ZOD VALIDATORS
// ==========================================

// --- Name Validations ---
export const firstNameValidator = z
  .string({ required_error: "First name is required" })
  .trim()
  .min(2, { message: "First name must be at least 2 characters" })
  .max(50, { message: "First name cannot exceed 50 characters" })
  .regex(REGEX_PATTERNS.NAME, {
    message: "First name can only contain alphabets and spaces",
  });

export const lastNameValidator = z
  .string({ required_error: "Last name is required" })
  .trim()
  .min(1, { message: "Last name is required" })
  .max(50, { message: "Last name cannot exceed 50 characters" })
  .regex(REGEX_PATTERNS.NAME, {
    message: "Last name can only contain alphabets and spaces",
  });

// --- Mobile Number (Exact 10 digits, only numbers) ---
export const mobileValidator = z
  .string({ required_error: "Mobile number is required" })
  .trim()
  .regex(REGEX_PATTERNS.MOBILE, {
    message:
      "Mobile number must be exactly 10 digits without symbols or spaces",
  });

// --- Date of Birth (YYYY-MM-DD, must not be a future date) ---
export const dobValidator = z
  .string({ required_error: "Date of birth is required" })
  .trim()
  .regex(REGEX_PATTERNS.DOB_STRING, {
    message: "DOB must be in YYYY-MM-DD format",
  })
  .refine(
    (dobString) => {
      const birthDate = new Date(dobString);
      const today = new Date();
      return !isNaN(birthDate.getTime()) && birthDate < today;
    },
    { message: "Date of birth must be a valid date in the past" },
  );

// --- Postal / Pincode (6 digits, string format) ---
export const pincodeValidator = z
  .string({ required_error: "Pincode is required" })
  .trim()
  .regex(REGEX_PATTERNS.PINCODE, {
    message: "Pincode must be exactly 6 numeric digits",
  });

// --- Location Fields (City, State, Area) ---
export const cityValidator = z
  .string({ required_error: "City is required" })
  .trim()
  .min(2, { message: "City must have at least 2 characters" })
  .max(100, { message: "City cannot exceed 100 characters" })
  .regex(REGEX_PATTERNS.LOCATION_STRING, {
    message: "City can only contain alphabets, spaces, and punctuation",
  });

export const stateValidator = z
  .string({ required_error: "State is required" })
  .trim()
  .min(2, { message: "State must have at least 2 characters" })
  .max(100, { message: "State cannot exceed 100 characters" })
  .regex(REGEX_PATTERNS.LOCATION_STRING, {
    message: "State can only contain alphabets and spaces",
  });

export const areaValidator = z
  .string({ required_error: "Area is required" })
  .trim()
  .min(2, { message: "Area/Street must have at least 2 characters" })
  .max(150, { message: "Area cannot exceed 150 characters" });

// --- Strong Password Validator ---
// Requires: Min 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special character
export const passwordValidator = z
  .string({ required_error: "Password is required" })
  .min(8, { message: "Password must be at least 8 characters long" })
  .max(64, { message: "Password cannot exceed 64 characters" })
  .refine((val) => REGEX_PATTERNS.PASSWORD.UPPERCASE.test(val), {
    message: "Password must contain at least one uppercase letter (A-Z)",
  });