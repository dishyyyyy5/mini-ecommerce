import { createSlice } from "@reduxjs/toolkit";

interface UiState {
  mobileMenuOpen: boolean;
  filterDrawerOpen: boolean;
}

const initialState: UiState = {
  mobileMenuOpen: false,
  filterDrawerOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
    },
    toggleFilterDrawer(state) {
      state.filterDrawerOpen = !state.filterDrawerOpen;
    },
    closeFilterDrawer(state) {
      state.filterDrawerOpen = false;
    },
  },
});

export const {
  toggleMobileMenu,
  closeMobileMenu,
  toggleFilterDrawer,
  closeFilterDrawer,
} = uiSlice.actions;

export default uiSlice.reducer;
