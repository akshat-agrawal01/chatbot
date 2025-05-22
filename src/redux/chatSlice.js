import { createSlice } from '@reduxjs/toolkit';

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    messages: [],
    sessionStorage:{}
  },
  reducers: {
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    setSessionStorage: (state, action) => {
      state.sessionStorage = action.payload;
    },
    resetChat: (state) => {
      state.messages = [];
     // state.selectedChatId = null;
    },
    setAllMessages: (state, action) => {
      state.messages = action.payload; // should be an array of messages
    },
  },
});

export const { addMessage, setSessionStorage, resetChat, setAllMessages } = chatSlice.actions;
export default chatSlice.reducer;
