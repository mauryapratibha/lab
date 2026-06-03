import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pendingItem: null,
  showReplacePopup: false,
  loading: false,
};

const labReplaceSlice = createSlice({
  name: "labReplace",
  initialState,
  reducers: {
    openReplacePopup: (state, action) => {
      state.pendingItem = action.payload;
      state.showReplacePopup = true;
    },

    closeReplacePopup: (state) => {
      state.pendingItem = null;
      state.showReplacePopup = false;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  openReplacePopup,
  closeReplacePopup,
  setLoading,
} = labReplaceSlice.actions;

export default labReplaceSlice.reducer;