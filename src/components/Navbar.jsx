import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate()
  return (
    <>
      <nav className="fixed top-0 z-20 w-full border-b border-gray-200 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-lg font-bold text-white shadow-md">
              N
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Nova Store
              </h1>
              <p className="text-xs text-gray-500">
                Shop Smart, Live Better
              </p>
            </div>
          </a>

          {/* Navigation */}
          <ul className="hidden items-center gap-10 font-medium md:flex">
           <li  onClick={() => navigate("/")}>
              Home
              
            </li>

            <li  onClick={() => navigate("products")}>
             Products
            </li>

            <li  onClick={() => navigate("/cart")}>
              Cart
            </li>
          </ul>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {/* Cart */}
            <button className="relative flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 transition hover:bg-gray-100">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 100 4 2 2 0 000-4Zm8 0a2 2 0 100 4 2 2 0 000-4Zm-8.5-3h9.25L19 7H7.312"
                />
              </svg>

              <span className="hidden md:block font-medium">
                Cart
              </span>

              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
                0
              </span>
            </button>

            {/* Mobile Menu */}
            <button className="rounded-lg p-2 transition hover:bg-gray-100 md:hidden">
              <svg
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

          </div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;