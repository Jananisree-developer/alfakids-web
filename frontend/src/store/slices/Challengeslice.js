import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { GetbaseUrl_Url } from "../../api";

export const initialForm = {
  type: "private",
  title: "",
  description: "",
  prize: "",
  currency: "INR",
};

/* ---------- Async Thunk ---------- */
export const createChallenge = createAsyncThunk(
  "challenge/create",
  async (form, { rejectWithValue }) => {
    try {
      const payload = {
        userid: localStorage.getItem("AKuserId") || "",
        type: form?.type || "private",
        title: (form?.title || "").trim(),
        description: (form?.description || "").trim(),
        prizeAmount: form?.prize ? Number(form.prize) : 0,
        currency: form?.currency || "INR",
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
      if (!state.form) state.form = { ...initialForm };
      state.form[field] = value;
      state.error = null;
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

// Explicit Exports
export const { setField, resetForm, clearError } = challengeSlice.actions;

export const selectChallengeForm = (state) =>
  state?.challenge?.form || state?.challenges?.form || initialForm;

export const selectCreateStatus = (state) =>
  state?.challenge?.status || state?.challenges?.status || "idle";

export const selectCreateError = (state) =>
  state?.challenge?.error || state?.challenges?.error || null;

export const validateChallengeForm = (form) => {
  const errors = {};
  if (!form?.title || !form.title.trim())
    errors.title = "Please enter a challenge title";
  if (!form?.description || !form.description.trim())
    errors.description = "Please enter a description";
  if (form?.type === "prize" && (!form?.prize || Number(form.prize) <= 0)) {
    errors.prize = "Enter a valid prize amount for Prize Winning challenges";
  }
  return errors;
};

export default challengeSlice.reducer;
