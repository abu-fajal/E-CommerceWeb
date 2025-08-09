import CategoryPage from "@/components/categories/CategoryPage"

export default function Category({ params }: { params: { category: string } }) {
  return <CategoryPage category={params.category} />
}
