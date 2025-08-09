import ProductDetailPage from "@/components/products/ProductDetailPage"

export default function ProductPage({ params }: { params: { id: string } }) {
  return <ProductDetailPage productId={params.id} />
}
