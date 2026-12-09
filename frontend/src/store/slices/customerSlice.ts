import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

export interface SavedAddress {
  id: string;
  label: string;
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault: boolean;
}

export interface CustomerOrderSummary {
  orderId: string;
  totalAmount: number;
  createdAt: string;
  status: string;
  itemCount: number;
}

interface CustomerState {
  isLoggedIn: boolean;
  name: string;
  email: string;
  phone: string;
  addresses: SavedAddress[];
  orders: CustomerOrderSummary[];
}

const initialState: CustomerState = {
  isLoggedIn: false,
  name: "",
  email: "",
  phone: "",
  addresses: [],
  orders: [],
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    loginCustomer(
      state,
      action: PayloadAction<{ name: string; email: string; phone?: string }>
    ) {
      state.isLoggedIn = true;
      state.name = action.payload.name;
      state.email = action.payload.email;
      if (action.payload.phone !== undefined) {
        state.phone = action.payload.phone;
      }
    },
    logoutCustomer(state) {
      state.isLoggedIn = false;
    },
    updateProfile(
      state,
      action: PayloadAction<{ name: string; email: string; phone: string }>
    ) {
      state.name = action.payload.name;
      state.email = action.payload.email;
      state.phone = action.payload.phone;
    },
    addAddress(state, action: PayloadAction<Omit<SavedAddress, "id">>) {
      const id = Date.now().toString();
      if (action.payload.isDefault || state.addresses.length === 0) {
        state.addresses.forEach((a) => (a.isDefault = false));
      }
      state.addresses.push({
        ...action.payload,
        id,
        isDefault: action.payload.isDefault || state.addresses.length === 0,
      });
    },
    setDefaultAddress(state, action: PayloadAction<string>) {
      state.addresses.forEach((a) => {
        a.isDefault = a.id === action.payload;
      });
    },
    removeAddress(state, action: PayloadAction<string>) {
      state.addresses = state.addresses.filter((a) => a.id !== action.payload);
      if (
        state.addresses.length > 0 &&
        !state.addresses.some((a) => a.isDefault)
      ) {
        state.addresses[0].isDefault = true;
      }
    },
    recordCustomerOrder(state, action: PayloadAction<CustomerOrderSummary>) {
      state.orders.unshift(action.payload);
    },
  },
});

export const {
  loginCustomer,
  logoutCustomer,
  updateProfile,
  addAddress,
  setDefaultAddress,
  removeAddress,
  recordCustomerOrder,
} = customerSlice.actions;

export const selectCustomer = (state: RootState) => state.customer;

export default customerSlice.reducer;
