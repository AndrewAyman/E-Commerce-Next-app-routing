"use client";
import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/products";

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchProducts = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async () => {
    const body = { name, price, description };
    if (editId) {
      await fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setEditId(null);
    } else {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }
    setName("");
    setPrice("");
    setDescription("");
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setName(item.name);
    setPrice(item.price);
    setDescription(item.description);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 24px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "32px" }}>
        Admin Panel 🛠️
      </h1>

      <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "24px", marginBottom: "40px" }}>
        <h2 style={{ marginBottom: "16px", fontWeight: "600" }}>
          {editId ? "Edit Product" : "Add New Product"}
        </h2>
        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />
        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={inputStyle}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={inputStyle}
        />
        <button onClick={handleSubmit} style={btnStyle("#f97316")}>
          {editId ? "Update" : "Add Product"}
        </button>
      </div>

      <h2 style={{ marginBottom: "16px", fontWeight: "600" }}>Products List</h2>
      {products.map((item) => (
        <div
          key={item._id}
          style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px", marginBottom: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          <div>
            <p style={{ fontWeight: "600" }}>{item.name}</p>
            <p style={{ color: "#888", fontSize: "14px" }}>{item.description}</p>
            <p style={{ color: "#f97316", fontWeight: "bold" }}>${item.price}</p>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={() => handleEdit(item)} style={btnStyle("#0f172a")}>Edit</button>
            <button onClick={() => handleDelete(item._id)} style={btnStyle("#ef4444")}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px 14px",
  marginBottom: "12px",
  border: "1px solid #e2e8f0",
  borderRadius: "8px",
  fontSize: "14px",
};

const btnStyle = (bg) => ({
  backgroundColor: bg,
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "14px",
});
