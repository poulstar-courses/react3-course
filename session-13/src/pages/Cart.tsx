import Banner from "../components/Banner";
import CartItem from "../components/CartItem";
import Container from "../components/Container";

// session 11
export default function Cart() {
  return (
    <div>
      <Banner title="Cart" />

      <Container>
        <div className="grid grid-cols-3 gap-20 mt-20 mb-15">
          <div className="col-span-2 flex flex-col gap-10 w-full">
            <CartItem />
            <CartItem />
            <CartItem />
          </div>

          <div className="col-span-1 bg-orange-50 w-full h-80 p-10">
            <h3 className="text-3xl font-bold text-center">Cart totals</h3>
            <div className="flex flex-col items-center mt-10 gap-10">
              <h5 className="text-xl font-semibold flex items-center gap-20">
                Total: <span className="text-lg text-gray-400">$500</span>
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
