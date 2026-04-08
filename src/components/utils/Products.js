import { useState } from "react";

export const products = [
  { id: 1, emoji: "🧴", name: "EcoSlim 500ml", price: 2.99 },
  { id: 2, emoji: "🍶", name: "AquaPure 750ml", price: 3.49 },
  { id: 3, emoji: "🧃", name: "JuiceBox 330ml", price: 1.99 },
];

const Products = ({ onAddToCart }) => {
  return (
    <div style={{ padding: 40 }}>
      <h2>Products</h2>

      {products.map((p) => (
        <div key={p.id} style={{ marginBottom: 20 }}>
          <span style={{ fontSize: "2rem" }}>{p.emoji}</span>
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>

          <button onClick={() => onAddToCart(p)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Products;