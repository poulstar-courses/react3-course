import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { CartProvider } from "../context/CartContext";

// session 2
export default function AppLayout() {
  return (
    <CartProvider>
      <Navbar />
      <Outlet />
      {/* session 6 */}
      <Footer />
      {/* end of session 6 */}
    </CartProvider>
  );
}
