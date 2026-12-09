"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import { useCustomer } from "@/context/CustomerContext";

export default function ProfilePage() {
  const router = useRouter();
  const { user, addresses, isLoggedIn, isLoading, refreshProfile, logout } =
    useCustomer();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [savedMsg, setSavedMsg] = useState(false);

  const [label, setLabel] = useState("Home");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [postalCode, setPostalCode] = useState("");

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.replace("/login");
    }
  }, [isLoading, isLoggedIn, router]);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setPhone(user.phone || "");
    }
  }, [user]);

  const profileMutation = useMutation({
    mutationFn: (payload: { name: string; phone: string }) =>
      apiRequest("/customer/profile", {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
    onSuccess: async () => {
      await refreshProfile();
      setSavedMsg(true);
      setTimeout(() => setSavedMsg(false), 2000);
    },
  });

  const addAddressMutation = useMutation({
    mutationFn: (payload: {
      label: string;
      line1: string;
      city: string;
      state: string;
      postalCode: string;
      isDefault: boolean;
    }) =>
      apiRequest("/customer/addresses", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: async () => {
      await refreshProfile();
      setLine1("");
      setCity("");
      setStateName("");
      setPostalCode("");
    },
  });

  const defaultAddressMutation = useMutation({
    mutationFn: (addressId: string) =>
      apiRequest(`/customer/addresses/${addressId}/default`, {
        method: "PATCH",
      }),
    onSuccess: () => refreshProfile(),
  });

  const deleteAddressMutation = useMutation({
    mutationFn: (addressId: string) =>
      apiRequest(`/customer/addresses/${addressId}`, {
        method: "DELETE",
      }),
    onSuccess: () => refreshProfile(),
  });

  if (isLoading || !isLoggedIn) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-sm text-slate-500">
        Loading profile...
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    profileMutation.mutate({ name: name.trim(), phone: phone.trim() });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!line1.trim() || !city.trim()) return;
    addAddressMutation.mutate({
      label: label.trim() || "Home",
      line1: line1.trim(),
      city: city.trim(),
      state: stateName.trim(),
      postalCode: postalCode.trim(),
      isDefault: addresses.length === 0,
    });
  };

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your personal details and saved shipping addresses.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
        >
          Logout
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Personal Details */}
        <form
          onSubmit={handleSaveProfile}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-slate-900">
            Personal Details
          </h2>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              value={user?.email || ""}
              disabled
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Phone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={profileMutation.isPending}
            className="btn-primary-glow rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:opacity-60"
          >
            {profileMutation.isPending
              ? "Saving..."
              : savedMsg
              ? "Saved ✓"
              : "Save Details"}
          </button>
        </form>

        {/* Add Address */}
        <form
          onSubmit={handleAddAddress}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-slate-900">
            Add New Address
          </h2>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Label (e.g. Home, Work)
            </label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Street Address
            </label>
            <input
              type="text"
              value={line1}
              onChange={(e) => setLine1(e.target.value)}
              required
              placeholder="123 MG Road"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              placeholder="City"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
            <input
              type="text"
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
              placeholder="State"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
            <input
              type="text"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder="PIN"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={addAddressMutation.isPending}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
          >
            {addAddressMutation.isPending ? "Adding..." : "Add Address"}
          </button>
        </form>
      </div>

      {/* Saved Addresses */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Saved Addresses ({addresses.length})
        </h2>
        {addresses.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            No saved addresses yet. Add one above.
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {addresses.map((addr) => (
              <div
                key={addr._id}
                className={`rounded-xl border p-4 ${
                  addr.isDefault
                    ? "border-sky-400 bg-sky-50/40"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    {addr.label}
                  </span>
                  {addr.isDefault && (
                    <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-700">
                      Default
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm text-slate-600">{addr.line1}</p>
                <p className="text-xs text-slate-500">
                  {[addr.city, addr.state, addr.postalCode]
                    .filter(Boolean)
                    .join(", ")}
                </p>
                <div className="mt-3 flex gap-3 text-xs font-medium">
                  {!addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => defaultAddressMutation.mutate(addr._id)}
                      className="text-sky-700 hover:underline"
                    >
                      Set Default
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteAddressMutation.mutate(addr._id)}
                    className="text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
