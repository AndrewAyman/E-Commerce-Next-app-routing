"use client";
import { useRouter } from "next/navigation";
import ProductsCard from "./ProductsCard";

const Products = ({ productsData, slug }) => {
  const router = useRouter();
  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
        <button
          onClick={() => router.back()}
          style={{ color: "#888", fontSize: "14px", background: "none", border: "none", cursor: "pointer" }}
        >
          ← Back
        </button>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", textTransform: "capitalize" }}>
          {slug}
        </h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" }}>
        {productsData.products.map((item) => (
          <ProductsCard item={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default Products;
