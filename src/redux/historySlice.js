import { createSlice } from '@reduxjs/toolkit';

const historySlice = createSlice({
  name: 'history',
  initialState: {
    historyMessages: [],
  },
  reducers: {
    addHistoryMessage: (state, action) => {
      state.historyMessages.push(action.payload);
    },
  },
});

export const { addHistoryMessage } = historySlice.actions;
export default historySlice.reducer;
