import Link from "next/link";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "80px 24px" }}>
      <h1 style={{ fontSize: "40px", fontWeight: "bold", marginBottom: "16px" }}>
        Welcome to MyShop 🛍️
      </h1>
      <p style={{ fontSize: "18px", color: "#888", marginBottom: "32px" }}>
        Browse our products across many categories
      </p>
      <Link
        href="/categories"
        style={{
          backgroundColor: "#f97316",
          color: "white",
          padding: "12px 28px",
          borderRadius: "8px",
          textDecoration: "none",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        Shop Now
      </Link>
    </div>
  );
}
