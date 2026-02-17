import { useCart } from "@/app/context/CartContext";

export const Cart = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  {
    /* I have destructured values from the useCart() hook
    `cart` → array of current items in the cart.
    `removeFromCart` → function to remove a single item by id.
    `clearCart` → function to empty the entire cart. */
  }

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  {
    /*
    Calculate the subtotal of the cart.
  `reduce` iterates over each item:
  `acc` → accumulator (starts at 0)
  `item.price * item.quantity` → total price for that item
  Adds all item totals to compute the subtotal
    */
  }

  return (
    <div className="p-4 border mt-6">
      <h2 className="text-xl mb-2">Cart</h2>
      {/* 
      Conditional rendering using ternary operator:

      If cart.length === 0 → show a message that the cart is empty.

       Else → render the list of cart items and subtotal.
      */}

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-2">
              {/*
                     Loop over each item in the cart to display it.
            `key={item.id}` is required for React to efficiently update DOM.
            'flex justify-between' → places content at both ends (name/quantity left, price/button right)
            'mb-2' → margin-bottom to space items
              */}
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>KES {item.price * item.quantity}</span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}
          <p className="mt-2 font-bold">Subtotal: KES {subtotal}</p>
          <button
            onClick={clearCart}
            className="mt-2 bg-red-500 text-white px-4 py-2"
          >
            Clear Cart
          </button>
          {/*
                Button to clear the entire cart
           Calls clearCart() when clicked
          */}
        </>
      )}
    </div>
  );
};
