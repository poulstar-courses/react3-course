import { FaTrash } from "react-icons/fa";
import { FaSquareMinus, FaSquarePlus } from "react-icons/fa6";

// session 11
export default function CartItem() {
  return (
    <div className="flex justify-between items-center h-40 shadow-md shadow-orange-500">
      <img className="w-40 h-full" src="" alt="" />
      <h4 className="text-2xl font-bold text-gray-900">Product name</h4>
      <h5 className="text-xl font-medium text-gray-800">$120</h5>
      <div className="flex justify-center items-center gap-5">
        <button className="cursor-pointer hover:scale-95 transition duration-300">
          <FaSquareMinus className="text-orange-500" size={30} />
        </button>
        <span className="text-xl font-bold text-gray-600 text-center w-4">
          7
        </span>
        <button className="cursor-pointer hover:scale-95 transition duration-300">
          <FaSquarePlus className="text-orange-500" size={30} />
        </button>
      </div>

      <button className="cursor-pointer hover:scale-95 transition duration-300 mr-10">
        <FaTrash className="text-rose-500" size={25} />
      </button>
    </div>
  );
}
// end of session 11
