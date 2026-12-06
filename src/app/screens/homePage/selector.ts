import { createSelector } from "reselect";
import { AppRootState } from "../../../lib/types/screen";

const selectHomePage = (state: AppRootState) => state.homePage;

// retrieve = read one piece of the homePage state
export const retrievePopularWatches = createSelector(
  selectHomePage,
  (HomePage) => HomePage.popularWatches
);

export const retrieveNewWatches = createSelector(
  selectHomePage,
  (HomePage) => HomePage.newWatches
);

export const retrieveTopUsers = createSelector(
  selectHomePage,
  (HomePage) => HomePage.topUsers
);
