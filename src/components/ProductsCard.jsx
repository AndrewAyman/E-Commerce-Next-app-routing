import Image from "next/image";

const ProductsCard = ({ item }) => {
  const { title, description, price, images } = item;
  return (
    <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", overflow: "hidden", backgroundColor: "#fff" }}>
      <Image
        src={images[0]}
        alt={title}
        width={250}
        height={180}
        style={{ width: "100%", objectFit: "cover" }}
      />
      <div style={{ padding: "16px" }}>
        <h2 style={{ fontSize: "15px", fontWeight: "600", marginBottom: "8px" }}>{title}</h2>
        <p style={{ fontSize: "13px", color: "#888", marginBottom: "12px" }}>
          {description.slice(0, 60)}...
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: "bold", color: "#f97316" }}>${price}</span>
          <button
            style={{ backgroundColor: "#0f172a", color: "white", border: "none", padding: "8px 14px", borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
