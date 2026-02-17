import { useCart } from "@/app/context/CartContext";

export const Cart = () => {
  const { cart, removeFromCart, clearCart } = useCart();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="p-4 border mt-6">
      <h2 className="text-xl mb-2">Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-2">
              <span>{item.name} x {item.quantity}</span>
              <span>${item.price * item.quantity}</span>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500">Remove</button>
            </div>
          ))}
          <p className="mt-2 font-bold">Subtotal: ${subtotal}</p>
          <button onClick={clearCart} className="mt-2 bg-red-500 text-white px-4 py-2">Clear Cart</button>
        </>
      )}
    </div>
  );
};
