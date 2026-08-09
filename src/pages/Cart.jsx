import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Cart = () => {
  const navigate = useNavigate();
  const [ count, setCount ] = useState(1);
  const [ count2, setCount2 ] = useState(1);


  useEffect(() => {
    console.log("Count changed");
  }, [count]);

  
  useEffect(() => {
    console.log("Count2 changed");
  }, [count2]);
  const increase = () => {
    setCount(count + 1);
  }

  const decrease = () => {
    setCount(count - 1);
  }

   const increase2 = () => {
    setCount2(count2 + 1);
  }

  const decrease2 = () => {
    setCount2(count2 - 1);
  }

  return (
    <section className="min-h-screen bg-gray-100 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-gray-500 mt-2">You have 2 items in your cart.</p>
        </div>

        <div className=" lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Item */}
            <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-5">
              <img
                src="./headphones.jpg"
                alt=""
                className="w-28 h-28 object-contain bg-gray-100 rounded-xl p-3"
              />

              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900">
                  Wireless Headphones
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Premium wireless sound quality.
                </p>

                <div className="flex items-center gap-4 mt-5">
                  <div className="flex items-center border rounded-lg">
                    <button onClick={decrease} className="px-4 py-2 text-lg">-</button>

                    <span className="px-5">{count}</span>

                    <button onClick={increase} className="px-4 py-2 text-lg">+</button>
                  </div>

                  <button className="text-red-500 font-medium">Remove</button>
                </div>
              </div>

              <h3 className="text-2xl font-bold">$89</h3>
            </div>

            {/* Second Item */}

            <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-5">
              <img
                src="./smartwatch.jpg"
                alt=""
                className="w-28 h-28 object-contain bg-gray-100 rounded-xl p-3"
              />

              <div className="flex-1">
                <h2 className="text-xl font-semibold">Smart Watch</h2>

                <p className="text-gray-500 text-sm mt-1">
                  Stylish smartwatch with fitness tracking.
                </p>

                <div className="flex items-center gap-4 mt-5">
                  <div className="flex items-center border rounded-lg">
                    <button onClick={decrease2} className="px-4 py-2">-</button>

                   
                    <span className="px-5">{count2}</span>

                    <button onClick={increase2} className="px-4 py-2">+</button>
                  </div>

                  <button className="text-red-500 font-medium">Remove</button>
                </div>
              </div>

              <h3 className="text-2xl font-bold">$129</h3>
            </div>
          </div>

          {/* Summary */}
          <div>
            <button
              onClick={() => navigate("/checkout")}
              className="w-full mt-8 bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;
