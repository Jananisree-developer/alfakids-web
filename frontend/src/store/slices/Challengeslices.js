import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { GetbaseUrl_Url } from "../../api";

// MUST BE EXPORTED AT THE TOP
export const initialForm = {
  type: "private", // "private" | "public" | "prize"
  title: "",
  description: "",
  prize: "",
  currency: "INR", // "INR" | "USD"
};

/* ---------- Validation ---------- */
export const validateChallengeForm = (form) => {
  const errors = {};
  const currentForm = form || initialForm;

  if (!currentForm.title || !currentForm.title.trim()) {
    errors.title = "Please enter a challenge title";
  }
  if (!currentForm.description || !currentForm.description.trim()) {
    errors.description = "Please enter a description";
  }
  if (
    currentForm.type === "prize" &&
    (!currentForm.prize || Number(currentForm.prize) <= 0)
  ) {
    errors.prize = "Enter a valid prize amount for Prize Winning challenges";
  }
  return errors;
};

/* ---------- Async: create challenge ---------- */
export const createChallenge = createAsyncThunk(
  "challenge/create",
  async (form, { rejectWithValue }) => {
    try {
      const currentForm = form || initialForm;
      const payload = {
        userid: localStorage.getItem("AKuserId") || "",
        type: currentForm.type || "private",
        title: (currentForm.title || "").trim(),
        description: (currentForm.description || "").trim(),
        prizeAmount: currentForm.prize ? Number(currentForm.prize) : 0,
        currency: currentForm.currency || "INR",
      };

      const response = await fetch(GetbaseUrl_Url("createchallenge"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (data.success === true || data.status === true) {
        return data.data ?? {};
      }
      return rejectWithValue(data.message || "Failed to create challenge.");
    } catch (err) {
      console.error("CREATE CHALLENGE ERROR:", err);
      return rejectWithValue("Unable to connect to server. Please try again.");
    }
  },
);

/* ---------- Slice ---------- */
const challengeSlice = createSlice({
  name: "challenge",
  initialState: {
    form: initialForm,
    status: "idle",
    error: null,
    created: null,
  },
  reducers: {
    setField: (state, action) => {
      const { field, value } = action.payload;
      if (!state.form) {
        state.form = { ...initialForm };
      }
      state.form[field] = value;
      if (state.error) state.error = null;
    },
    resetForm: (state) => {
      state.form = { ...initialForm };
      state.status = "idle";
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createChallenge.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(createChallenge.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.created = action.payload;
      })
      .addCase(createChallenge.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Something went wrong.";
      });
  },
});

export const { setField, resetForm, clearError } = challengeSlice.actions;

/* ---------- Selectors ---------- */
export const selectChallengeForm = (s) =>
  s?.challenge?.form || s?.challenges?.form || initialForm;

export const selectCreateStatus = (s) =>
  s?.challenge?.status || s?.challenges?.status || "idle";

export const selectCreateError = (s) =>
  s?.challenge?.error || s?.challenges?.error || null;

export default challengeSlice.reducer;
