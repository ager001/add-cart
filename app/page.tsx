"use client";

import { Cart } from "@/components/Cart";
import { useCart } from "./context/CartContext";
import { CheckoutButton } from "@/components/CheckoutButton";

const products = [
  { id: "1", name: "T-shirt", price: 25 },
  { id: "2", name: "Jeans", price: 50 },
  { id: "3", name: "Hat", price: 15 },
];
// Above is a static array of products and each product has a unique id, name and price



export default function Home() {
  const { addToCart } = useCart();

  // useCart() hook gives access to cart state functions.
  // Here I have destructured addToCart so we can add products to the cart.

  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="border p-4">
            <h2>{product.name}</h2>
            <p>KES {product.price}</p>
            <button
              onClick={() => addToCart({ ...product, quantity: 1 })}
              className="mt-2 bg-blue-500 text-white px-4 py-2"
            >
              Add to Cart
            </button>
            {/*  Button to add this product to cart
             onClick calls addToCart and adds quantity: 1 */}
          </div>
        ))}
      </div>

      
      <Cart />
      <CheckoutButton />
    </div>
  );
}
