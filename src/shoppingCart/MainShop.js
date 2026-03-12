import { CartProvider } from "./CartContext";
import { Products } from "./ProductList";
import { ShoppingCart } from "./ShoppingCart";

function MainShop() {
  return (
    <CartProvider>
      <h1>E-Commerce Store</h1>
      <Products />
      <ShoppingCart />
    </CartProvider>
  );
}
export default MainShop;