import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Heart, ShoppingCart, X, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Header = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold text-2xl px-3 py-1 rounded">
                Z
              </div>
              <span className="text-2xl font-bold text-gray-800">Zenifys</span>
            </Link>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <div className="text-xl font-bold text-gray-800">8 800 332 65-66</div>
                <div className="text-xs text-gray-500">Support 24/7</div>
              </div>

              <div className="flex items-center space-x-4">
                <button className="hover:text-blue-600 transition">
                  <User className="w-6 h-6" />
                </button>
                <button className="hover:text-blue-600 transition relative">
                  <Heart className="w-6 h-6" />
                  <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    0
                  </span>
                </button>
                <button
                  onClick={() => setIsCartOpen(!isCartOpen)}
                  className="hover:text-blue-600 transition relative"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>
                <div className="text-right">
                  <div className="text-xs text-gray-500">Your cart</div>
                  <div className="font-bold text-gray-800">${cartTotal.toFixed(2)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="I'm searching for..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2">
                <Search className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        <nav className="bg-gradient-to-r from-blue-800 to-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex space-x-1">
              <Link
                to="/"
                className="px-6 py-3 bg-yellow-500 text-gray-900 font-semibold hover:bg-yellow-600 transition"
              >
                Home
              </Link>
              <Link
                to="/products"
                className="px-6 py-3 hover:bg-blue-700 transition"
              >
                Electronics
              </Link>
              <button className="px-6 py-3 hover:bg-blue-700 transition">
                Gardening
              </button>
              <button className="px-6 py-3 hover:bg-blue-700 transition">
                Deals
              </button>
              <button className="px-6 py-3 hover:bg-blue-700 transition">
                New Arrivals
              </button>
              <button className="px-6 py-3 hover:bg-blue-700 transition">
                Brands
              </button>
              <button className="px-6 py-3 hover:bg-blue-700 transition">
                Blog
              </button>
              <button className="px-6 py-3 hover:bg-blue-700 transition">
                Contact Us
              </button>
            </div>
          </div>
        </nav>
      </header>

      {isCartOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out animate-slide-in">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-bold">Shopping Cart ({cartCount})</h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="hover:bg-gray-100 p-2 rounded-full transition"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cartItems.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500">Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4 border-b pb-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm line-clamp-2">
                            {item.name}
                          </h3>
                          <p className="text-blue-600 font-bold mt-1">
                            ${item.price.toFixed(2)}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="ml-auto text-red-500 hover:text-red-700 text-sm"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="border-t p-6 bg-gray-50">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-blue-600">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                  <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 rounded-lg transition">
                    Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
};
