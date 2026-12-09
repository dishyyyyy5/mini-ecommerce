import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import cartReducer from "./slices/cartSlice";
import uiReducer from "./slices/uiSlice";
import customerReducer from "./slices/customerSlice";

const rootReducer = combineReducers({
  cart: cartReducer,
  ui: uiReducer,
  customer: customerReducer,
});

const persistedReducer = persistReducer(
  { key: "root", storage, whitelist: ["cart", "customer"] },
  rootReducer
);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
