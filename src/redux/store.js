import { configureStore } from '@reduxjs/toolkit';
import chatReducer from './chatSlice';
import historyReducer from './historySlice';
import { chatApi } from './apiSlice';

export const store = configureStore({
  reducer: {
    chat: chatReducer,
    history: historyReducer,
    [chatApi.reducerPath]: chatApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(chatApi.middleware),
});
