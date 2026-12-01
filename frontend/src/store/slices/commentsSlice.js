
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import api from "../../clientApi";

// export const fetchComments = createAsyncThunk(
//   "comments/fetch",
//   async (postId, { rejectWithValue }) => {
//     try {
//       const res = await api.get(`/get-comments?postId=${postId}`);
//       return { postId, items: res.data || [] };
//     } catch (err) {
//       return rejectWithValue(err.message);
//     }
//   }
// );

// export const addComment = createAsyncThunk(
//   "comments/add",
//   async ({ postId, userId, comments }, { rejectWithValue }) => {
//     try {
//       const res = await api.post("/add-comments", {
//         postdata: { postId, userId, comments },
//       });
//       return { postId, comment: res.data };
//     } catch (err) {
//       return rejectWithValue(err.message);
//     }
//   }
// );

// const commentsSlice = createSlice({
//   name: "comments",
//   initialState: {
//     byPost: {},
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       // Fetch
//       .addCase(fetchComments.pending, (state, action) => {
//         const postId = action.meta.arg;
//         if (!state.byPost[postId]) state.byPost[postId] = { items: [], loading: true };
//         else state.byPost[postId].loading = true;
//       })
//       .addCase(fetchComments.fulfilled, (state, action) => {
//         const { postId, items } = action.payload;
//         state.byPost[postId] = { items, loading: false };
//       })
//       .addCase(fetchComments.rejected, (state, action) => {
//         const postId = action.meta.arg;
//         if (state.byPost[postId]) state.byPost[postId].loading = false;
//       })
//       // Add
//       .addCase(addComment.fulfilled, (state, action) => {
//         const { postId, comment } = action.payload;
//         if (!state.byPost[postId]) state.byPost[postId] = { items: [], loading: false };
//         state.byPost[postId].items.unshift(comment); // Add to top
//       });
//   },
// });

// export default commentsSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../clientApi";

export const fetchComments = createAsyncThunk(
  "comments/fetch",
  async (postId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/get-comments?postId=${postId}`);
      return { postId, items: res.data?.data || res.data || [] };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addComment = createAsyncThunk(
  "comments/add",
  async ({ postId, userId, comments, parentId = null }, { rejectWithValue }) => {
    try {
      const res = await api.post("/add-comments", {
        postdata: { postId, userId, comments, parentId },
      });
      return { postId, comment: res.data?.data || res.data };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const commentsSlice = createSlice({
  name: "comments",
  initialState: {
    byPost: {},
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchComments.pending, (state, action) => {
        const postId = action.meta.arg;
        if (!state.byPost[postId]) state.byPost[postId] = { items: [], loading: true };
        else state.byPost[postId].loading = true;
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        const { postId, items } = action.payload;
        state.byPost[postId] = { items, loading: false };
      })
      .addCase(fetchComments.rejected, (state, action) => {
        const postId = action.meta.arg;
        if (state.byPost[postId]) state.byPost[postId].loading = false;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        const { postId, comment } = action.payload;
        if (!state.byPost[postId]) state.byPost[postId] = { items: [], loading: false };
        
        if (comment.parentId) {
          // If it's a reply, push into that parent's replies array
          const parent = state.byPost[postId].items.find(
            (c) => c._id === comment.parentId
          );
          if (parent) {
            if (!parent.replies) parent.replies = [];
            parent.replies.push(comment);
          }
        } else {
          // Top-level comment
          if (!comment.replies) comment.replies = [];
          state.byPost[postId].items.unshift(comment);
        }
      });
  },
});

export default commentsSlice.reducer;