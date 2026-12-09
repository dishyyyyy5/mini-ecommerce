"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  apiRequest,
  clearCustomerToken,
  getCustomerToken,
} from "@/lib/api";
import type { ApiResponse } from "@/types";
import { useAppDispatch } from "@/store/hooks";
import {
  loginCustomer,
  logoutCustomer,
} from "@/store/slices/customerSlice";

export interface CustomerAddress {
  _id: string;
  label: string;
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault: boolean;
}

export interface CustomerProfile {
  _id: string;
  name: string;
  email: string;
  phone: string;
  addresses: CustomerAddress[];
}

interface CustomerContextValue {
  user: CustomerProfile | null;
  addresses: CustomerAddress[];
  isLoggedIn: boolean;
  isLoading: boolean;
  refreshProfile: () => Promise<CustomerProfile | null>;
  logout: () => void;
}

const CustomerContext = createContext<CustomerContextValue>({
  user: null,
  addresses: [],
  isLoggedIn: false,
  isLoading: true,
  refreshProfile: async () => null,
  logout: () => {},
});

export function CustomerProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const [user, setUser] = useState<CustomerProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshProfile = useCallback(async (): Promise<CustomerProfile | null> => {
    const token = getCustomerToken();
    if (!token) {
      setUser(null);
      dispatch(logoutCustomer());
      setIsLoading(false);
      return null;
    }

    try {
      const res = await apiRequest<ApiResponse<CustomerProfile>>(
        "/customer/profile"
      );
      setUser(res.data);
      dispatch(
        loginCustomer({
          name: res.data.name,
          email: res.data.email,
          phone: res.data.phone || "",
        })
      );
      return res.data;
    } catch {
      clearCustomerToken();
      setUser(null);
      dispatch(logoutCustomer());
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [dispatch]);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const logout = useCallback(() => {
    clearCustomerToken();
    setUser(null);
    dispatch(logoutCustomer());
    queryClient.clear();
  }, [dispatch, queryClient]);

  return (
    <CustomerContext.Provider
      value={{
        user,
        addresses: user?.addresses || [],
        isLoggedIn: Boolean(user),
        isLoading,
        refreshProfile,
        logout,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomer() {
  return useContext(CustomerContext);
}
