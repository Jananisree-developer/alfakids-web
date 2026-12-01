import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../clientApi";

export const toggleLike = createAsyncThunk(
  "engagement/toggleLike",
  async ({ postId, userId }, { rejectWithValue }) => {
    try {
      const res = await api.post("update-likes", { postdata: { postId, userId } });
      return { postId, isLiked: res.data.isLiked };
    } catch (err) {
      return rejectWithValue(err.message || "Failed to like post");
    }
  }
);

export const toggleSave = createAsyncThunk(
  "engagement/toggleSave",
  async ({ postId, userId }, { rejectWithValue }) => {
    try {
      const res = await api.post("update-saves", { postdata: { postId, userId } });
      return { postId, isSaved: res.data.isSaved };
    } catch (err) {
      return rejectWithValue(err.message || "Failed to save post");
    }
  }
);

const engagementSlice = createSlice({
  name: "engagement",
  initialState: {
    // keyed by postId, so every card's state is independent
    byPost: {},
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(toggleLike.fulfilled, (state, action) => {
        const { postId, isLiked } = action.payload;
        if (!state.byPost[postId]) state.byPost[postId] = {};
        state.byPost[postId].isLiked = isLiked;
      })
      .addCase(toggleSave.fulfilled, (state, action) => {
        const { postId, isSaved } = action.payload;
        if (!state.byPost[postId]) state.byPost[postId] = {};
        state.byPost[postId].isSaved = isSaved;
      });
  },
});

export default engagementSlice.reducer;