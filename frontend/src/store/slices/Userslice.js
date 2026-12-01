import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../clientApi";

// POST /get-user-profile — called ONCE (in App.jsx), result lives in Redux
// after that. Every other component just reads it from the store.
export const fetchUserProfile = createAsyncThunk(
  "user/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const userid = localStorage.getItem("AKuserId");

      if (!userid) {
        return rejectWithValue("No logged-in user found");
      }

      const res = await api.post("get-user-profile", {
        postdata: { userid },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load user profile");
    }
  }
);
const saved = JSON.parse(localStorage.getItem("user") || "{}");
const userSlice = createSlice({
  name: "user",
  initialState: {
      id: localStorage.getItem("AKuserId") || null,
    username: null,
    profilepicture: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearUser: (state) => {
      state.id = null;
      state.username = null;
      state.profilepicture = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        // Only pull out the 3 fields we actually need — keeps the
        // store small instead of holding the whole profile payload.
        state.id = action.payload._id;
        state.username = action.payload.username;
        state.profilepicture = action.payload.profilepicture;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearUser } = userSlice.actions;
export default userSlice.reducer;