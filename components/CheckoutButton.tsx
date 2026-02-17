import { useCart } from "@/app/context/CartContext";

export const CheckoutButton = () => {
  const { cart, clearCart } = useCart();

  const handleCheckout = async () => {
    if (cart.length === 0) return alert("Cart is empty");

    const total = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart, total }),
    });

    const data = await res.json();
    alert(data.message);
    clearCart();
  };

  return (
    <button onClick={handleCheckout} className="mt-4 bg-green-500 text-white px-4 py-2">
      Checkout
    </button>
  );
};
