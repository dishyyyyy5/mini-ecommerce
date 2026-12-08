"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Category, Product } from "@/types";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { ProductForm, ProductFormValues } from "@/components/admin/ProductForm";

export default function NewProductPage() {
  const router = useRouter();
  const qc = useQueryClient();

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => apiRequest<ApiResponse<Category[]>>("/categories"),
  });

  const mutation = useMutation({
    mutationFn: (values: ProductFormValues) =>
      apiRequest<ApiResponse<Product>>("/products", {
        method: "POST",
        body: JSON.stringify(values),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      router.push("/admin/products");
    },
  });

  return (
    <AdminGuard>
      <h1 className="mb-6 text-2xl font-bold tracking-tight text-neutral-900">
        Create Product
      </h1>
      <ProductForm
        categories={categoriesData?.data || []}
        onSubmit={(values) => mutation.mutate(values)}
        isSubmitting={mutation.isPending}
        submitLabel="Create Product"
        serverError={mutation.error ? (mutation.error as Error).message : null}
      />
    </AdminGuard>
  );
}
