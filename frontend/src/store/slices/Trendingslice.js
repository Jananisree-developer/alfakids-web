import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../clientApi";

const PAGE_SIZE = 10;


// export const fetchTrending = createAsyncThunk(
//   "trending/fetch",
//   async (cursor = null, { rejectWithValue }) => {
//     try {
//       const query = cursor
//         ? `/trending/get-trending-challenges?limit=${PAGE_SIZE}&cursor=${cursor}`
//         : `/trending/get-trending-challenges?limit=${PAGE_SIZE}`;
//       const res = await api.get(query);
//       return {
//         cursor,
//         items: res.data,
//         nextCursor: res.nextCursor,
//         hasMore: res.hasMore,
//       };
//     } catch (err) {
//       return rejectWithValue(err.message || "Failed to load trending challenges");
//     }
//   }
// );

export const fetchTrending = createAsyncThunk(
  "trending/fetch",
  async (cursor = null, { getState, rejectWithValue }) => {
    try {
      // Get current logged-in userId from state
      const state = getState();
      const userId = state.user?.id || state.user?._id || "";

      const query = `/trending/get-trending-challenges?limit=10${
        userId ? `&userId=${userId}` : ""
      }`;

      const res = await api.get(query);
      return {
        items: res.data,
        hasMore: res.hasMore,
      };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);


const trendingSlice = createSlice({
  name: "trending",
  initialState: {
    items: [],
    nextCursor: null,
    hasMore: true,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrending.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrending.fulfilled, (state, action) => {
        const { cursor, items, nextCursor, hasMore } = action.payload;
        state.loading = false;
        // no cursor = first page (fresh load) → replace
        // cursor present = load-more scroll → append 10 more
        state.items = cursor ? [...state.items, ...items] : items;
        state.nextCursor = nextCursor;
        state.hasMore = hasMore;
      })
      .addCase(fetchTrending.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default trendingSlice.reducer;