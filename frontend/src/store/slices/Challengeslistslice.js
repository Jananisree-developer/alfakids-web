import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../clientApi";

// GET /challenges  → returns the list of active challenges for the banner
export const fetchChallenges = createAsyncThunk(
  "challengesList/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("challenges");
      return res.data; // array of challenges
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load challenges");
    }
  }
);

const challengesListSlice = createSlice({
  name: "challengesList",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchChallenges.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchChallenges.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchChallenges.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default challengesListSlice.reducer;