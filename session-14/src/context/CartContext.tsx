import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { ICartItem } from "../types";

// session 14
interface ICartContext {
  cartItems: ICartItem[];
  cartQty: number;
  increase: (id: number) => void;
  decrease: (id: number) => void;
  remove: (id: number) => void;
  getProductQty: (id: number) => number;
}

const CartContext = createContext({} as ICartContext);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useLocalStorage<ICartItem[]>(
    "cartItems",
    [],
  );

  const cartQty = cartItems.reduce((total, item) => total + item.qty, 0);

  console.log(cartItems);

  function increase(id: number) {
    setCartItems((curItems) => {
      const inCartItem = curItems.find((item) => item.id === id);

      if (!inCartItem) return [...curItems, { id, qty: 1 }];

      return curItems.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      );
    });
  }

  function decrease(id: number) {
    setCartItems((curItems: ICartItem[]) => {
      const inCartItem = curItems.find((item) => item.id === id);

      if (!inCartItem) return curItems;

      if (inCartItem.qty === 1) {
        return curItems.filter((item) => item.id !== id);
      }

      return curItems.map((item) =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item,
      );
    });
  }

  function getProductQty(id: number) {
    return cartItems.find((item) => item.id === id)?.qty || 0;
  }

  function remove(id: number) {
    setCartItems((curItems) => curItems.filter((item) => item.id !== id));
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartQty,
        increase,
        decrease,
        remove,
        getProductQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
// end of session 14
