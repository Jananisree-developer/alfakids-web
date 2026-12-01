import { configureStore } from "@reduxjs/toolkit";
import challengeReducer from "./slices/Challengeslice";
import feedReducer from "./slices/Feedslice"
import challengesListReducer from "./slices/Challengeslistslice";
import userReducer from "./slices/Userslice";
import trendingReducer from "./slices/Trendingslice";
import engagementReducer from "./slices/engagementSlice"
import commentsReducer from "./slices/commentsSlice"
export const store = configureStore({
  reducer: {
    challenge: challengeReducer,
    feed: feedReducer,
    challengesList: challengesListReducer,
    user: userReducer,
    trending: trendingReducer,
    engagement: engagementReducer,
    comments: commentsReducer,
  },
});
