

const Footer = () => {
  return (
    <>
    <footer className="bg-gray-950 text-gray-300 mt-20">
  <div className="max-w-7xl mx-auto px-6 py-14">

    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

      {/* Logo */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold text-lg">
            N
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Nova Store
            </h2>
            <p className="text-sm text-gray-400">
              Shop Smart, Live Better
            </p>
          </div>
        </div>

        <p className="text-gray-400 leading-7">
          Discover premium quality products with the best prices and fast delivery.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-white font-semibold text-lg mb-5">
          Quick Links
        </h3>

        <ul className="space-y-3">
          <li><a href="/" className="hover:text-white">Home</a></li>
          <li><a href="/products" className="hover:text-white">Products</a></li>
          <li><a href="/cart" className="hover:text-white">Cart</a></li>
          <li><a href="#" className="hover:text-white">Contact</a></li>
        </ul>
      </div>

      {/* Customer */}
      <div>
        <h3 className="text-white font-semibold text-lg mb-5">
          Customer Care
        </h3>

        <ul className="space-y-3">
          <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
          <li><a href="#" className="hover:text-white">FAQs</a></li>
          <li><a href="#" className="hover:text-white">Support</a></li>
        </ul>
      </div>

      {/* Newsletter */}
      <div>
        <h3 className="text-white font-semibold text-lg mb-5">
          Newsletter
        </h3>

        <p className="text-gray-400 mb-4">
          Subscribe to receive updates and exclusive offers.
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-3 outline-none focus:border-white"
        />

        <button className="w-full mt-3 rounded-lg bg-white text-black py-3 font-semibold hover:bg-gray-200 transition">
          Subscribe
        </button>
      </div>

    </div>

    <hr className="border-gray-800 my-10" />

    <div className="flex flex-col md:flex-row justify-between items-center gap-4">

      <p className="text-gray-500 text-sm">
        © 2026 Nova Store. All Rights Reserved.
      </p>

      <div className="flex gap-5 text-gray-400">
        <a href="#" className="hover:text-white">Facebook</a>
        <a href="#" className="hover:text-white">Instagram</a>
        <a href="#" className="hover:text-white">Twitter</a>
        <a href="#" className="hover:text-white">LinkedIn</a>
      </div>

    </div>

  </div>
</footer>
    
    </>
  )
}

export default Footer