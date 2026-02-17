import { useCart } from "@/app/context/CartContext";

export const CheckoutButton = () => {
  const { cart, clearCart } = useCart();

  {/*
    Destructure the cart state and `clearCart` function from `useCart()`.
  `cart` → current items in the cart.
  `clearCart` → function to empty the entire cart after successful checkout.
    */}


    {/*Declare an asynchronous function to handle the checkout process.
    This function will be called when the user clicks the button. */}
  const handleCheckout = async () => {
    if (cart.length === 0) return alert("Cart is empty");

    {/*
      First, check if the cart is empty.
      If empty, show an alert and stop execution.
      */}

    const total = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);
    {/*
       Calculate the total cost of the cart.
    Uses `reduce` to sum all `item.price * item.quantity`.
    `acc` starts at 0 and accumulates the total price.
      */}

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
