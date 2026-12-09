import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";
import { findProduct } from "../data/products.js";
import { totals, validQuantity } from "../data/cart-math.jsx";
const Context = createContext(null);
export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("vethaa-cart") ?? "[]");
      if (Array.isArray(raw))
        setLines(
          raw.filter(
            (line) =>
              typeof line?.productId === "string" &&
              Boolean(findProduct(line.productId)) &&
              typeof line.size === "string" &&
              Number.isInteger(line.quantity) &&
              line.quantity > 0 &&
              line.quantity <= 99,
          ),
        );
    } catch {
      /* damaged storage starts empty */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("vethaa-cart", JSON.stringify(lines));
      } catch {
        /* storage may be disabled */
      }
  }, [lines, ready]);
  const add = (id, quantity = 1, size) => {
    const product = findProduct(id);
    if (!product || !product.available) return;
    const selected = size ?? product.size;
    setLines((current) => {
      const existing = current.find((l) => l.productId === id && l.size === selected);
      return existing
        ? current.map((l) =>
            l === existing ? { ...l, quantity: validQuantity(l.quantity + quantity) } : l,
          )
        : [...current, { productId: id, size: selected, quantity: validQuantity(quantity) }];
    });
    toast.success(`${product.name} added to your cart`);
  };
  const update = (id, size, quantity) =>
    setLines((current) =>
      current.map((l) =>
        l.productId === id && l.size === size ? { ...l, quantity: validQuantity(quantity) } : l,
      ),
    );
  const remove = (id, size) =>
    setLines((current) => current.filter((l) => l.productId !== id || l.size !== size));
  const subtotal = lines.reduce(
    (sum, l) => sum + (findProduct(l.productId)?.price ?? 0) * l.quantity,
    0,
  );
  const listTotal = lines.reduce(
    (sum, l) => sum + (findProduct(l.productId)?.originalPrice ?? 0) * l.quantity,
    0,
  );
  return (
    <Context.Provider
      value={{
        lines,
        count: lines.reduce((s, l) => s + l.quantity, 0),
        add,
        update,
        remove,
        clear: () => setLines([]),
        amounts: totals(subtotal, listTotal),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useCart() {
  const value = useContext(Context);
  if (!value) throw new Error("CartProvider is required");
  return value;
}
