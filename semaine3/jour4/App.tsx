import { Cart } from "./Cart";
import { CartProvider } from "./CartContext";
import { ProductList } from "./ProductList";

export default function App() {
  return (
    <CartProvider>
      <div style={{ display: "flex", gap: 32 }}>
        <ProductList />
        <Cart />
      </div>
    </CartProvider>
  );
}
