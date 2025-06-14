import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { reducers } from "./index";  // import combined reducers

// Combine reducers into a root reducer
const rootReducer = combineReducers(reducers);

// Configure the store
export const store = configureStore({
  reducer: rootReducer,
  // Redux Toolkit includes thunk by default, no need to add explicitly
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
  devTools: process.env.NODE_ENV !== "production",
});

// Export types for RootState and Dispatch
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
