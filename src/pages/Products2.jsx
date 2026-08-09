import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import products from "../data/Products";
import { useState } from "react";

const Products2 = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState({});
  console.log("🚀 ~ Products2 ~ error:", error);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");
  const [productData, setProductData] = useState(() => {
    const saved = localStorage.getItem("products");

    return saved ? JSON.parse(saved) : products;
  });

  const lastId = productData[productData.length - 1].id;
  const newId = lastId + 1;


  const validationError = () => {
    const newErrors = {};
    console.log("🚀 ~ validationError ~ newErrors:", newErrors);

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!category.trim()) {
      newErrors.category = "Category is required";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!price.trim()) {
      newErrors.price = "Price is required";
    }

    if (!rating.trim()) {
      newErrors.rating = "Rating is required";
    }

    setError(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    const newProducts = {
      id: newId,
      name,
      category,
      price,
      description,
    };

    const updatedProducts = [...productData, newProducts];
    setProductData(updatedProducts);

    localStorage.setItem("products", JSON.stringify(updatedProducts));

    setName("");
    setCategory("");
    setDescription("");
    setPrice("");
    setRating("");
    validationError();
   
  };

  return (
    <>
      <section className="bg-gray-100 min-h-screen pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest text-gray-500">
              Our Collection
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
              Explore Our Products
            </h1>

            <p className="text-gray-500 max-w-2xl mx-auto mt-4">
              Discover premium products carefully selected for quality, style,
              and everyday convenience.
            </p>
          </div>

          <div className="flex justify-end mb-8">
            <button
              className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors"
              onClick={() => setIsOpen(true)}
            >
              Add new product
            </button>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full md:w-96 px-5 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-black"
            />

            <select className="w-full md:w-56 px-5 py-3 rounded-xl border border-gray-300 outline-none">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Accessories</option>
              <option>Home</option>
            </select>
          </div>

          {/* Products Grid */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {productData?.map((product) => (
              <Card key={product.id} product={product} />
            ))}
          </div>

          {/* Modal */}
          {isOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white p-8 rounded-xl w-full max-w-md relative">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="Product Name"
                  className="w-full px-5 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-black mb-4"
                />

                {error.name && <p className="text-red-500">{error.name}</p>}

                <input
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  type="text"
                  placeholder="Product Category"
                  className="w-full px-5 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-black mb-4"
                />
                {error.category && (
                  <p className="text-red-500">{error.category}</p>
                )}
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  type="text"
                  placeholder="Product Description"
                  className="w-full px-5 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-black mb-4"
                />
                {error.description && (
                  <p className="text-red-500">{error.description}</p>
                )}
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  type="number"
                  placeholder="Product Price"
                  className="w-full px-5 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-black mb-4"
                />
                {error.price && <p className="text-red-500">{error.price}</p>}
                <input
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  type="number"
                  placeholder="Product Rating"
                  className="w-full px-5 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-black mb-4"
                />
                {error.rating && <p className="text-red-500">{error.rating}</p>}
                <div className="flex justify-between">
                  <buttton
                    onClick={handleSubmit}
                    className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    Submit
                  </buttton>

                  <buttton
                    onClick={() => {
                      setIsOpen(false);
                    }}
                    className="bg-red-500 text-white px-6 py-3 rounded-xl hover:bg-red-600 transition-colors"
                  >
                    close
                  </buttton>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Products2;
