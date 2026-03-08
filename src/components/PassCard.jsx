import { useContext } from "react";
import { CartContext } from "../context/CartContext";


function PassCard({ id, image, title, price, discount = 0 }) {
  const { addToCart } = useContext(CartContext);

  const finalPrice = price - (price * discount) / 100;

  return (
    <div className="flex flex-col overflow-hidden transition duration-300 border border-gray-800 bg-gray-900 rounded-2xl hover:border-green-400 hover:shadow-lg hover:shadow-green-400/10 group">
      
      <div className="relative overflow-hidden aspect-video border-b border-gray-800">
        <img
          src={image}
          alt={title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute px-2.5 py-1 text-xs font-bold text-black rounded-md shadow-sm top-3 left-3 bg-green-400 tracking-wide">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1 p-5">
        
        {/* Title */}
        <h3 className="mb-4 text-lg font-semibold tracking-tight text-white line-clamp-1" title={title}>
          {title}
        </h3>

        {/* Price Section */}
        <div className="flex items-center justify-between mt-auto mb-5">
          <div className="flex flex-col">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              Price
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-green-400">
                ₹{finalPrice.toFixed(0)}
              </span>
              {discount > 0 && (
                <span className="text-sm text-gray-500 line-through decoration-gray-500">
                  ₹{price}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Button */}
        <button
        onClick={() => addToCart({id, title, price, image})}
        className="w-full py-2.5 font-medium text-black transition-all duration-200 rounded-lg bg-green-400 hover:bg-green-300 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-green-400/50">
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default PassCard;