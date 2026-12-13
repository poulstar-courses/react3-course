import { useParams } from "react-router";
import Banner from "../components/Banner";
import Container from "../components/Container";
import { useEffect, useState } from "react";
import type { IProduct } from "../types";
import Spinner from "../components/Spinner";
import { Rating } from "react-simple-star-rating";
import { FaSquareMinus, FaSquarePlus } from "react-icons/fa6";
import { useCart } from "../context/CartContext";

// session 13
export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<IProduct | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // session 15
  const { increase, decrease, getProductQty } = useCart();
  // add functions to jsx
  // end of session 15

  useEffect(() => {
    async function getProduct() {
      try {
        setLoading(true);
        const res = await fetch(`https://dummyjson.com/products/${params.id}`);
        if (!res.ok) throw new Error("404 product not found.");
        const data = await res.json();
        setProduct(data);
        setError("");
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    }
    getProduct();
  }, [params.id]);

  if (error) return <p>{error}</p>;

  return (
    <div>
      <Banner title={product?.title || ""} />

      {loading ? (
        <div className="flex justify-center my-10">
          <Spinner size={60} />
        </div>
      ) : (
        <Container>
          <div className="grid grid-cols-2 items-center gap-10 my-15">
            <div className="grid grid-cols-4 gap-5 items-center">
              <div className="flex flex-col gap-5">
                {product?.images.map((img) => (
                  <img
                    className="shadow-md shadow-orange-400 rounded-xl"
                    src={img}
                    alt={product.title}
                    key={img}
                  />
                ))}
              </div>
              <div className="col-span-3">
                <img
                  className="shadow-md shadow-orange-400 rounded-xl w-full h-full"
                  src={product?.thumbnail}
                  alt={product?.title}
                />
              </div>
            </div>

            <div>
              <h1 className="text-3xl text-gray-700 font-bold">
                {product?.title}
              </h1>

              <p className="text-2xl text-gray-500 font-medium my-5">
                ${product?.price}
              </p>

              <div className="flex items-center gap-2 my-3">
                <Rating
                  readonly
                  initialValue={product?.rating}
                  allowFraction
                  size={30}
                  fillColor="#facc15"
                  SVGstyle={{ display: "inline" }}
                />

                <span className="text-base font-medium text-gray">
                  {product?.rating}
                </span>
              </div>

              <p className="text-lg text-gray-800 font-normal w-2/3 leading-7">
                {product?.description}
              </p>

              <div className="flex items-center gap-15 mt-10">
                <div className="border border-orange-500 rounded-md flex items-center justify-between w-[20%]">
                  <button
                    className="cursor-pointer hover:scale-95 transition duration-300"
                    onClick={() => decrease(product?.id as number)}
                  >
                    <FaSquareMinus className="text-orange-500" size={40} />
                  </button>

                  <span className="text-xl font-bold text-gray-600 text-center">
                    {getProductQty(product?.id as number)}
                  </span>

                  <button
                    className="cursor-pointer hover:scale-95 transition duration-300"
                    onClick={() => increase(product?.id as number)}
                  >
                    <FaSquarePlus className="text-orange-500" size={40} />
                  </button>
                </div>

                <button
                  className="bg-orange-400 text-xl font-medium text-orange-50 rounded py-2.5 px-7 cursor-pointer hover:bg-orange-500 transition duration-300"
                  onClick={() => increase(product?.id as number)}
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </Container>
      )}
    </div>
  );
}
// end of session 13
