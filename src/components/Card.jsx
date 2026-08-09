import products from "../data/Products";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Card = (props) => {
  const navigate = useNavigate();
  const { product } = props;

  return (
    <>
     
    <div onClick={()=> navigate(`/products/${product.id}`)} className="w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

      {/* Product Image */}
      <a href="#" className="block overflow-hidden bg-gray-100">
        <img
          className="h-64 w-full object-contain p-6 transition-transform duration-300 hover:scale-105"
          src={product.image}
          alt={name}
        />
      </a>

      <div className="space-y-4 p-5">

        {/* Category & Rating */}
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
            {product.category}
          </span>

          <span className="flex items-center gap-1 text-sm font-medium text-yellow-500">
            ⭐ 4.8
          </span>
        </div>

        {/* Product Name */}
        <h2 className="line-clamp-1 text-xl font-bold text-gray-900">
          {product.name}
        </h2>

        {/* Description */}
        <p className="line-clamp-2 text-sm leading-6 text-gray-500">
          {product.description}
        </p>

        {/* Price & Button */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold text-gray-900">
            ${product.price}
          </span>

          <button
            className="rounded-xl bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
    
    </>
  );
};

export default Card;