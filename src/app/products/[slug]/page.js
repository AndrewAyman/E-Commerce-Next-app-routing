import Products from "@/components/Products";

async function getProducts(slug) {
  const res = await fetch(
    `https://dummyjson.com/products/category/${slug}`,
    { cache: "force-cache" }
  );
  return res.json();
}

export default async function ProductsPage({ params }) {
  const { slug } = await params;
  const productsData = await getProducts(slug);
  return <Products productsData={productsData} slug={slug} />;
}