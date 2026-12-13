import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import CartItem from "../components/CartItem";
import Container from "../components/Container";
import { useCart } from "../context/CartContext";
import type { IProduct } from "../types";
import Spinner from "../components/Spinner";

// session 11
export default function Cart() {
  // session 15
  const { cartItems } = useCart();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const cartProductIds = cartItems.map((item) => item.id).join(",");

  const totalPrice = products.reduce((total, product) => {
    const item = cartItems.find((item) => item.id === product.id);

    return total + product.price * (item?.qty ?? 0);
  }, 0);

  useEffect(() => {
    async function getProducts() {
      if (!cartProductIds) {
        setProducts([]);
        setLoading(false);
        return;
      }

      const data = await Promise.all(
        cartProductIds
          .split(",")
          .map((id) =>
            fetch(`https://dummyjson.com/products/${id}`).then((res) =>
              res.json(),
            ),
          ),
      );

      setProducts(data);
      setLoading(false);
    }

    getProducts();
  }, [cartProductIds]);

  // end of session 15

  return (
    <div>
      <Banner title="Cart" />

      <Container>
        <div className="grid grid-cols-3 gap-20 mt-20 mb-15">
          <div className="col-span-2 flex flex-col gap-10 w-full">
            {/* session 15 */}
            {loading && (
              <div className="grid place-items-center py-12">
                <Spinner size={30} />
              </div>
            )}

            {products.length === 0 && !loading && <p>Your cart is empty.</p>}

            {products.map((product) => (
              <CartItem
                key={product.id}
                product={product}
                qty={cartItems.find((item) => item.id === product.id)?.qty ?? 0}
              />
            ))}

            {/* end of session 15 */}
          </div>

          <div className="col-span-1 bg-orange-50 w-full h-80 p-10">
            <h3 className="text-3xl font-bold text-center">Cart totals</h3>
            <div className="flex flex-col items-center mt-10 gap-10">
              <h5 className="text-xl font-semibold flex items-center gap-20">
                Total:
                <span className="text-lg text-gray-400">
                  ${totalPrice.toFixed(2)}
                </span>
              </h5>
            </div>
            <button className="flex justify-center mx-auto mt-15 text-orange-400 font-medium border border-orange-400 py-3 px-15 cursor-pointer hover:bg-orange-400 hover:text-white transition duration-300">
              Check out
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
}
// end of session 11
