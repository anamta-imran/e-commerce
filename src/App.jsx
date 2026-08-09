import products from "./data/Products";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import {Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Products2 from "./pages/Products2";
import Checkout from "./pages/Checkout";
import Productdetail from "./pages/Productdetail";

function App() {
  return (
    
    <>
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/products" element={<Products2 />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/products/:id" element={<Productdetail />}/>
        
      </Route>
    </Routes>
    </>
   
  );
}

export default App;