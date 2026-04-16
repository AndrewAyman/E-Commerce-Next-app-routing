import Categories from "@/components/Categories";

async function getCategories() {
  const res = await fetch("https://dummyjson.com/products/categories", {
    cache: "force-cache",
  });
  return res.json();
}

export default async function CategoriesPage() {
  const categoriesData = await getCategories();
  return <Categories categoriesData={categoriesData} />;
}
