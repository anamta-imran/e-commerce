import { useNavigate,  } from "react-router-dom";
const Checkout = () => {
    const navigate = useNavigate();

  return (
    <>
     <div>

            <div className="bg-white mt-20 rounded-2xl shadow-sm p-6 sticky top-28">

              <h2 className="text-2xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>$218</span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>$10</span>
                </div>

                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>$12</span>
                </div>

                <hr />

                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>$240</span>
                </div>

              </div>

              

              <button onClick={()=> navigate("/")} className="w-full mt-3 border bg-black text-white border-gray-300 py-3 rounded-xl font-medium transition">
                Continue Shopping
              </button>

            </div>

          </div>
    
    </>
  )
}

export default Checkout