import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import Container from "../components/Container";
import Product from "../components/Product";
import type { IProduct } from "../types";
import Spinner from "../components/Spinner";

// session 12
export default function Shop() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const limit = 40;
  const skip = (page - 1) * limit;
  const totalPages = Math.ceil(total / limit);

  useEffect(() => {
    async function getProducts() {
      try {
        setLoading(true);
        setError("");

        const base =
          category === "All"
            ? "https://dummyjson.com/products"
            : `https://dummyjson.com/products/category/${category}`;

        const res = await fetch(`${base}?limit=${limit}&skip=${skip}`);
        if (!res.ok) throw new Error("Something went wrong!");
        const data = await res.json();

        setProducts(data.products);
        setTotal(data.total);
      } catch (err) {
        setError((err as Error).message);
        console.log((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    getProducts();
  }, [category, page, skip]);

  function handleChangeCategory(cat: string) {
    setCategory(cat);
    setPage(1);
  }

  return (
    <div>
      <Banner title="Shop" />

      <Container>
        <div className="flex justify-center gap-4 my-8 flex-wrap">
          {[
            "All",
            "beauty",
            "womens-dresses",
            "mens-shoes",
            "mens-watches",
          ].map((cat) => (
            <button
              className={`capitalize px-6 py-2 rounded-full border-2 transition-all cursor-pointer hover:border-orange-400 text-gray-600 ${cat === category ? "bg-orange-400 text-white border-orange-400" : "border-gray-200"}`}
              onClick={() => handleChangeCategory(cat)}
              key={cat}
              disabled={loading}
            >
              {cat.split("-").join(" ")}
            </button>
          ))}
        </div>

        <div className="my-15">
          {error && <p>{error}</p>}
          {loading ? (
            <div className="flex justify-center items-center p-8">
              <Spinner />
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-10">
              {products.length > 0 &&
                products.map((product) => (
                  <Product product={product} key={product.id} />
                ))}
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 my-10 flex-wrap">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNumber) => (
                <button
                  className={`w-10 h-10 rounded-lg border transition-all cursor-pointer ${pageNumber === page ? "bg-orange-400 text-white border-orange-400" : "border-gray-300 hover:bg-orange-50"}`}
                  onClick={() => setPage(pageNumber)}
                  disabled={loading}
                  key={pageNumber}
                >
                  {pageNumber}
                </button>
              ),
            )}
          </div>
        )}
      </Container>
    </div>
  );
}
// end of session 12
