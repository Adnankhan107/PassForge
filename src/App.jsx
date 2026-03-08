import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar"
import Home from "./pages/Home";
import Deals from "./components/Deals"
import Store from "./pages/Store";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

function App() {

  return (
      <BrowserRouter>
      <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Home />
            <Deals />
          </>
        }/>
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/Store" element={<Store />} />
      </Routes>
      </CartProvider>
      </BrowserRouter>
  )
}

export default App
