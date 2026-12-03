
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  isLoading: true,
  avatarUri: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action) {
      if (state.user?.uid !== action.payload?.uid) {
        state.avatarUri = null;
      }

      state.user = action.payload;
    },

    setAuthLoading(state, action) {
      state.isLoading = action.payload;
    },

    setAvatar(state, action) {
      state.avatarUri = action.payload;
    },
  },
});

export const {
  setUser,
  setAuthLoading,
  setAvatar,
} = authSlice.actions;

export default authSlice.reducer;
