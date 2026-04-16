import Link from "next/link";

const Navbar = () => {
  return (
    <div style={{ backgroundColor: "#0f172a", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Link href="/" style={{ color: "#f97316", fontWeight: "bold", fontSize: "20px", textDecoration: "none" }}>
        MyShop 🛍️
      </Link>
      <div style={{ display: "flex", gap: "24px" }}>
        <Link href="/categories" style={{ color: "white", textDecoration: "none", fontSize: "14px" }}>
          All Categories
        </Link>
        <Link href="/admin" style={{ color: "#f97316", textDecoration: "none", fontSize: "14px", fontWeight: "bold" }}>
          Admin 🛠️
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
