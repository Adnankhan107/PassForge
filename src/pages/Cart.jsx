import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    totalPrice,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useContext(CartContext);

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-24 text-gray-400">
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
        <p className="mt-2">Add some passes from the store.</p>

        <Link
          to="/store"
          className="inline-block mt-6 bg-green-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-green-300 transition"
        >
          Browse Store
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      <div className="space-y-6">
        {cartItems.map(item => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-gray-900 p-4 rounded-xl border border-gray-800"
          >

            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 object-cover rounded-md"
              />

              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-gray-400 text-sm">
                  ₹{item.price} each
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">

              <button
                onClick={() => decreaseQuantity(item.id)}
                className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700"
              >
                -
              </button>

              <span className="font-semibold">{item.quantity}</span>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700"
              >
                +
              </button>

              <button
                onClick={() => removeFromCart(item.id)}
                className="ml-4 text-red-400 hover:text-red-300"
              >
                Remove
              </button>

            </div>

            <div className="text-green-400 font-bold">
              ₹{item.price * item.quantity}
            </div>

          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-between items-center border-t border-gray-800 pt-6">

        <div>
          <span className="text-xl font-semibold">Total</span>
          <div className="text-2xl font-bold text-green-400">
            ₹{totalPrice}
          </div>
        </div>

        <Link
          to="/checkout"
          className="bg-green-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-green-300 transition"
        >
          Proceed to Checkout
        </Link>

      </div>
    </div>
  );
}

export default Cart;