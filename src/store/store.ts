import { configureStore } from "@reduxjs/toolkit";
import { formReducer } from "@/store/formSlice";

export const store = configureStore({
  reducer: {
    form: formReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["form/setValue"],
        ignoredActionPaths: ["payload.value"],
        ignoredPaths: ["form.values"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
