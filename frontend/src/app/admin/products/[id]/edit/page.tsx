"use client";

import { useParams, useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Category, Product } from "@/types";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { ProductForm, ProductFormValues } from "@/components/admin/ProductForm";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const qc = useQueryClient();

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => apiRequest<ApiResponse<Category[]>>("/categories"),
  });

  const { data: productData, isLoading } = useQuery({
    queryKey: ["admin", "product", params.id],
    queryFn: () => apiRequest<ApiResponse<Product>>(`/products/${params.id}`),
    enabled: Boolean(params.id),
  });

  const mutation = useMutation({
    mutationFn: (values: ProductFormValues) =>
      apiRequest<ApiResponse<Product>>(`/products/${params.id}`, {
        method: "PUT",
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
        Edit Product
      </h1>
      {isLoading || !productData?.data ? (
        <p className="text-sm text-neutral-500">Loading product...</p>
      ) : (
        <ProductForm
          initialData={productData.data}
          categories={categoriesData?.data || []}
          onSubmit={(values) => mutation.mutate(values)}
          isSubmitting={mutation.isPending}
          submitLabel="Save Changes"
          serverError={mutation.error ? (mutation.error as Error).message : null}
        />
      )}
    </AdminGuard>
  );
}
