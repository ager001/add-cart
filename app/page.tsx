"use client";

import { Cart } from "@/components/Cart";
import { useCart } from "./context/CartContext";
import { CheckoutButton } from "@/components/CheckoutButton";

const products = [
  { id: "1", name: "T-shirt", price: 25 },
  { id: "2", name: "Jeans", price: 50 },
  { id: "3", name: "Hat", price: 15 },
];

export default function Home() {
  const { addToCart } = useCart();

  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="border p-4">
            <h2>{product.name}</h2>
            <p>${product.price}</p>
            <button
              onClick={() => addToCart({ ...product, quantity: 1 })}
              className="mt-2 bg-blue-500 text-white px-4 py-2"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* ✅ Move these inside the parent div */}
      <Cart />
      <CheckoutButton />
    </div>
  );
}
