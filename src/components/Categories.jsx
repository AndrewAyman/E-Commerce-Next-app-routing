import Link from "next/link";

const Categories = ({ categoriesData }) => {
  return (
    <div style={{ padding: "40px 24px", maxWidth: "1100px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>All Categories</h1>
      <p style={{ color: "#888", marginBottom: "32px" }}>Select a category to see products</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" }}>
        {categoriesData.map((item) => (
          <div
            key={item.slug}
            style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "20px", backgroundColor: "#fff" }}
          >
            <h2 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "16px", textTransform: "capitalize" }}>
              {item.name}
            </h2>
            <Link
              href={`/products/${item.slug}`}
              style={{ backgroundColor: "#f97316", color: "white", padding: "8px 16px", borderRadius: "8px", textDecoration: "none", fontSize: "14px" }}
            >
              View Products
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
