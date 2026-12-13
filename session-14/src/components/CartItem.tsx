import { FaTrash } from "react-icons/fa";
import { FaSquareMinus, FaSquarePlus } from "react-icons/fa6";
import { useCart } from "../context/CartContext";
import type { IProduct } from "../types";

// session 11
export default function CartItem(
  {
    // session 15
    product,
    qty,
  }: {
    product: IProduct;
    qty: number;
  },
  // end of session 15
) {
  // session 15
  const { decrease, increase, remove } = useCart();
  // add to jsx
  // end of session 15

  return (
    <div className="flex justify-between items-center h-40 shadow-md shadow-orange-500">
      <img
        className="w-40 h-full object-contain"
        src={product.thumbnail}
        alt={product.title}
      />
      <h4 className="text-2xl font-bold text-gray-900">{product.title}</h4>
      <h5 className="text-xl font-medium text-gray-800">
        {/* session 15 */}${(product.price * qty).toFixed(2)}
        {/* end of session 15 */}
      </h5>
      <div className="flex justify-center items-center gap-5">
        <button
          type="button"
          className="cursor-pointer hover:scale-95 transition duration-300"
          onClick={() => decrease(product.id)}
        >
          <FaSquareMinus className="text-orange-500" size={30} />
        </button>
        <span className="text-xl font-bold text-gray-600 text-center w-4">
          {qty}
        </span>
        <button
          type="button"
          className="cursor-pointer hover:scale-95 transition duration-300"
          onClick={() => increase(product.id)}
        >
          <FaSquarePlus className="text-orange-500" size={30} />
        </button>
      </div>

      <button
        type="button"
        aria-label={`Remove ${product.title} from cart`}
        className="cursor-pointer hover:scale-95 transition duration-300 mr-10"
        onClick={() => remove(product.id)}
      >
        <FaTrash className="text-rose-500" size={25} />
      </button>
    </div>
  );
}
// end of session 11
