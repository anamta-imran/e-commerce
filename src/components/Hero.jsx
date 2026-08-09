
import heroImage from "../assets/hero.png";
const Hero = () => {
  return (
    <section className="bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-12">

        {/* Left Content */}
        <div>
          <span className="inline-block px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">
            New Collection 2026
          </span>

          <h1 className="mt-6 text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
            Shop Your
            <span className="block text-black">
              Favorite Products
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-8 max-w-lg">
            Discover premium products at the best prices. From electronics
            to fashion, everything you need is just one click away.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="px-7 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-800 transition">
              Shop Now
            </button>

            <button className="px-7 py-3 rounded-xl border border-gray-300 text-gray-800 font-medium hover:bg-gray-100 transition">
              Explore
            </button>
          </div>

          <div className="mt-10 flex gap-10">
            <div>
              <h3 className="text-2xl font-bold">10K+</h3>
              <p className="text-gray-500">Happy Customers</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">500+</h3>
              <p className="text-gray-500">Products</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">24/7</h3>
              <p className="text-gray-500">Support</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={heroImage}
            alt="Hero"
            className="w-full max-w-lg drop-shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;