import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../clientApi";

// GET /feed?type=trending  → each tab passes its own "type" so the
// backend returns the correctly filtered/sorted list for that tab.
// export const fetchFeed = createAsyncThunk(
//   "feed/fetch",
//   async (tab, { rejectWithValue }) => {
//     try {
//       const res = await api.get(`feed?type=${tab}`);
//       return { tab, items: res.data };
//     } catch (err) {
//       return rejectWithValue(err.message || "Failed to load feed");
//     }
//   }
// );


export const fetchFeed = createAsyncThunk(
  "feed/fetch",
  async (tab, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const user = state.user;
      const userId = user?.id || user?._id || user?.user?.id || user?.user?._id || "";

      // 👈 Pass both type and userId
      const res = await api.get(`/feed?type=${tab}&userId=${userId}`);
      return { tab, items: res.data };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);


const feedSlice = createSlice({
  name: "feed",
  initialState: {
    // keyed by tab id, so switching tabs doesn't wipe out what
    // was already loaded for another tab
    byTab: {
      forYou: [],
      trending: [],
      new: [],
      skills: [],
      reels: [],
      live: [],
    },
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeed.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeed.fulfilled, (state, action) => {
        state.loading = false;
        state.byTab[action.payload.tab] = action.payload.items || [];
      })
      .addCase(fetchFeed.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default feedSlice.reducer;