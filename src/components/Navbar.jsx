import { Link } from "react-router-dom";
import logo from "../assets/logo3.png";
import { Star, ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );


  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-gray-800 rounded-2xl mt-3.5 mr-1.5 ml-1.5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-xl overflow-hidden">
            <img
              src={logo}
              alt="PassForge logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-lg font-semibold tracking-wide">
            PassForge
          </span>
        </div>

        <div className="flex items-center gap-10 text-sm font-medium">
          <Link to="/" className="hover:text-green-400 transition">
            Home
          </Link>

          <Link to="/store" className="hover:text-green-400 transition">
            Store
          </Link>
        </div>

        <div className="flex items-center gap-6">

        <Link to="/cart" className="relative flex items-center">
          <ShoppingCart size={22} />

          {totalQuantity > 0 && (
          <span className="absolute -top-2 -right-2 bg-green-400 text-black text-xs font-bold px-1.5 py-0.5 rounded-full">
          {totalQuantity}
          </span>
        )}
        </Link>


  <a
      href="https://github.com"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 px-4 py-2 bg-gray-900 border
       border-gray-800 rounded-lg hover:border-green-400 hover:text-green-400 hover:shadow-lg hover:shadow-green-400/20 transition"
      >
        <Star size={18} />
      <span className="text-sm font-semibold">Star on GitHub</span>
  </a>

        </div>
      </div>
    </nav>
  );
}

export default Navbar