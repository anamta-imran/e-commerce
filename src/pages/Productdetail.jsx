import { useNavigate, useParams } from "react-router-dom";
import products from "../data/Products";

const Productdetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
const product = products.find((i) => i.id === Number(id));


 if (!product) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center text-white">
        Product Not Found
      </div>
    );
  }

  return (
    <section className="bg-gray-100 min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-6">

        <button
          onClick={() => navigate("/products")}
          className="mb-8 mt-20 border border-gray-700 text-black px-5 py-2 rounded-lg hover:bg-black hover:text-white transition"
        >
          ← Back
        </button>

        <div className="bg-white rounded-2xl shadow-md p-8 grid lg:grid-cols-2 gap-12">

          {/* Product Image */}
          <div className="bg-gray-100 rounded-2xl flex items-center justify-center p-10">
        <img
  src={product.image}
  alt={product.name}
  className="w-full max-w-md object-contain"
/>
          </div>

          {/* Product Details */}
          <div>

            <span className="inline-block px-3 py-1 rounded-full bg-gray-200 text-sm font-medium">
              {product.category}
            </span>

            <h1 className="text-4xl font-bold text-gray-900 mt-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-4">
              <span className="text-yellow-500 text-xl">
                ⭐⭐⭐⭐⭐
              </span>

              <span className="text-gray-500">
                (4.8 Reviews)
              </span>
            </div>

            <p className="text-gray-600 leading-8 mt-6">
              {product.description}
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mt-8">
              ${product.price}
            </h2>

            <div className="flex gap-4 mt-10">

              <button className="px-8 py-3 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 transition">
                Add to Cart
              </button>

              <button className="px-8 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 transition">
                Buy Now
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Productdetail;