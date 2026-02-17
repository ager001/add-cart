"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { CartItem, CartContextType } from "@/app/types/Cart";

{
  /*
Imports React functionality:
  
createContext → to create a new context
useContext → to consume the context in child components
useState → to manage cart state
ReactNode → type for children in the provider component

  */
}

const CartContext = createContext<CartContextType | undefined>(undefined);
// Creates a new React context for the cart.
// The generic type `<CartContextType | undefined>` ensures TypeScript knows the shape of the context.
// Initially set to `undefined` because the real value will be provided by CartProvider.
// Using undefined allows us to detect if a component tries to use the context outside of the provider.

export const CartProvider = ({ children }: { children: ReactNode }) => {
  // Declares a provider component that will wrap parts of the app that need cart access.
  // `children: ReactNode` allows any JSX elements or components to be nested inside.
  // This is the **central place to manage cart state** for the app.
  //ReactNode is a TypeScript type that represents: Anything React can render.



  const [cart, setCart] = useState<CartItem[]>([]);
  //React state hook to store current cart items.
  //TypeScript type `<CartItem[]>` ensures the array only contains valid CartItem objects.
  //Initialized as an empty array since the cart is empty on first load.

  const addToCart = (item: CartItem) => {
    //to add an item to the cart.
    //Accepts a `CartItem` object, including id, name, price, and quantity.

    setCart((prev) => {
      //Updates cart state using functional `setState` to ensure we have the latest state.
      // `prev` contains the previous cart array.
      const existingItem = prev.find((i) => i.id === item.id);
      //Checks if the item is already in the cart by matching id.
      //If found, we will increment its quantity instead of adding a duplicate entry.
      if (existingItem) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i,
        );
      }
      return [...prev, item];
    });
    //If the item exists, map over the array and update the quantity of the matching item.
    // Uses spread `{ ...i }` to create a new object (state must be immutable).
    //Other items remain unchanged.
  };

  const removeFromCart = (id: string) =>
    setCart((prev) => prev.filter((i) => i.id !== id));
  //Removes a single item from the cart by id.
  //Uses `.filter()` to create a **new array** without the item (immutability).
  //Simple one-liner because we don’t need to check if the item exists—filter will return the array unchanged if not found.
  const clearCart = () => setCart([]);
  //Clears the entire cart by setting state to an empty array.
  //Useful after checkout or when the user manually wants to empty the cart.

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
//Wraps children with CartContext.Provider so all nested components can access the cart.
//Provides an object containing the cart array and all manipulation functions.
//Any component inside this provider can now use `useCart()` to read or modify cart state.

{/* 
  A hook is just:

A function that uses other React hooks (useState, useContext, etc.)

React treats any function that starts with use as a hook by convention.

But because it:

Starts with use

Calls useContext

…it becomes a custom hook.

export const useCart = () => {
This creates a custom hook called useCart.

Think of it like this:

"Give me access to the cart system."

const context = useContext(CartContext);
This line is the key 🔑

useContext(CartContext) means:

"Go find the nearest <CartContext.Provider> above me in the component tree and give me its value."

Remember in your CartProvider:

<CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
That value object is what useContext retrieves.

So this line:

const context = useContext(CartContext);
Is basically saying:

“Give me { cart, addToCart, removeFromCart, clearCart }”

if (!context) throw new Error("useCart must be used within a CartProvider");
This is a safety check.

If you try to use useCart() in a component that is NOT wrapped in <CartProvider>, then:

useContext(CartContext)
will return undefined.

So this line prevents silent bugs and throws a clear error instead.

return context;
This returns:

{
  cart,
  addToCart,
  removeFromCart,
  clearCart
}
So when you use the hook in a component:

const { cart, addToCart } = useCart();
You are literally receiving that object.
  */}
