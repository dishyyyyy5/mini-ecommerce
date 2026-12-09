"use client";

import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "@/store/store";
import { queryClient } from "@/lib/query-client";
import { CustomerProvider } from "@/context/CustomerContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <CustomerProvider>{children}</CustomerProvider>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}
