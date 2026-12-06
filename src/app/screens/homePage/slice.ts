import { createSlice } from "@reduxjs/toolkit";
import { HomePageState } from "../../../lib/types/screen";

const initialState: HomePageState = {
  popularWatches: [],
  newWatches: [],
  topUsers: [],
};

// Reducer: puts the data that comes with an action into the store
const homePageSlice = createSlice({
  name: "homePage",
  initialState,
  reducers: {
    setPopularWatches: (state, action) => {
      state.popularWatches = action.payload;
    },
    setNewWatches: (state, action) => {
      state.newWatches = action.payload;
    },
    setTopUsers: (state, action) => {
      state.topUsers = action.payload;
    },
  },
});

export const { setPopularWatches, setNewWatches, setTopUsers } =
  homePageSlice.actions;

const HomePageReducer = homePageSlice.reducer;
export default HomePageReducer;
