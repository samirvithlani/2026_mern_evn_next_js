import { GetProductById } from "@/lib/data";
import { Suspense } from "react";

async function ProductComponent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const foundProduct = GetProductById(id);

  return (
    <div>
      <p>PRODUCT ID = {id}</p>
      <h1>ProductName = {foundProduct?.name}</h1>
      <h2 className="text-semibold font-italic">{foundProduct?.category}</h2>
    </div>
  );
}

//ssr
export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="p-8">
      <h1>PRODUCT DETAIL PAGE</h1>
      <Suspense fallback="Loading...">
        <ProductComponent params={params}></ProductComponent>
      </Suspense>
    </main>
  );
}
