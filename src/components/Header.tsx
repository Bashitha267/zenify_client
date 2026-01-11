import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Heart, ShoppingCart, X, Plus, Minus, ChevronDown, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import logo from '../assests/logo.png';

export const Header = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [electronicsOpen, setElectronicsOpen] = useState(false);
  const [gardeningOpen, setGardeningOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart } = useCart();

  const electronicsRef = useRef<HTMLDivElement>(null);
  const gardeningRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (electronicsRef.current && !electronicsRef.current.contains(event.target as Node)) {
        setElectronicsOpen(false);
      }
      if (gardeningRef.current && !gardeningRef.current.contains(event.target as Node)) {
        setGardeningOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const electronicsCategories = [
    'Laptops & Computers',
    'Smartphones & Tablets',
    'Audio & Headphones',
    'Cameras & Photography',
    'Gaming Consoles'
  ];

  const gardeningCategories = [
    'Garden Tools',
    'Seeds & Plants',
    'Fertilizers & Soil',
    'Outdoor Furniture',
    'Watering Systems'
  ];

  // Common classes for the dropdown menu to handle Mobile vs Desktop
  const dropdownClasses = "bg-white md:bg-white text-gray-900 md:shadow-2xl md:rounded-lg py-2 md:z-[1000] md:border md:border-gray-200 md:absolute md:top-full md:left-0 md:w-64 w-full";
  const mobileDropdownClasses = "bg-gray-50 text-gray-900 w-full pl-4";

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img src={logo} alt="Zenifys Logo" className="w-8 h-8 md:w-10 md:h-10 object-contain" />
              <span className="text-xl md:text-2xl font-bold text-gray-800">Zenifys</span>
            </Link>

            <div className="flex items-center space-x-2 md:space-x-6">
              <div className="text-right hidden lg:block">
                <div className="text-xl font-bold text-gray-800">1234566789</div>
                <div className="text-xs text-gray-500">Support 24/7</div>
              </div>

              <div className="flex items-center space-x-2 md:space-x-4">
                <button className="hover:text-blue-600 transition hidden sm:block">
                  <User className="w-5 h-5 md:w-6 md:h-6" />
                </button>
                <button className="hover:text-blue-600 transition relative hidden sm:block">
                  <Heart className="w-5 h-5 md:w-6 md:h-6" />
                  <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    0
                  </span>
                </button>
                <button
                  onClick={() => setIsCartOpen(!isCartOpen)}
                  className="hover:text-blue-600 transition relative"
                >
                  <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>
                <div className="text-right hidden md:block">
                  <div className="text-xs text-gray-500">Your cart</div>
                  <div className="font-bold text-gray-800">${cartTotal.toFixed(2)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="I'm searching for..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2">
                <Search className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        <nav className="bg-gradient-to-r from-blue-800 to-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4">
            {/* Desktop Navigation - Hidden on mobile */}
            <div className="hidden md:flex space-x-1 pb-2 md:pb-0">
              <Link
                to="/"
                className="px-4 md:px-6 py-3 bg-yellow-500 text-gray-900 font-semibold hover:bg-yellow-600 transition text-sm md:text-base whitespace-nowrap"
              >
                Home
              </Link>
              
              {/* Electronics Dropdown */}
              <div className="relative" ref={electronicsRef}>
                <button
                  onClick={() => {
                    setElectronicsOpen(!electronicsOpen);
                    setGardeningOpen(false);
                  }}
                  className="px-4 md:px-6 py-3 hover:bg-blue-700 transition text-sm md:text-base whitespace-nowrap flex items-center space-x-1"
                >
                  <span>Electronics</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${electronicsOpen ? 'rotate-180' : ''}`} />
                </button>
                {electronicsOpen && (
                  <div className={dropdownClasses}>
                    {electronicsCategories.map((category, index) => (
                      <Link
                        key={index}
                        to="/coming-soon"
                        onClick={() => setElectronicsOpen(false)}
                        className="block px-4 py-3 hover:bg-blue-50 transition text-sm font-medium border-b last:border-b-0 border-gray-100"
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Gardening Dropdown */}
              <div className="relative" ref={gardeningRef}>
                <button
                  onClick={() => {
                    setGardeningOpen(!gardeningOpen);
                    setElectronicsOpen(false);
                  }}
                  className="px-4 md:px-6 py-3 hover:bg-blue-700 transition text-sm md:text-base whitespace-nowrap flex items-center space-x-1"
                >
                  <span>Gardening</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${gardeningOpen ? 'rotate-180' : ''}`} />
                </button>
                {gardeningOpen && (
                  <div className={dropdownClasses}>
                    {gardeningCategories.map((category, index) => (
                      <Link
                        key={index}
                        to="/coming-soon"
                        onClick={() => setGardeningOpen(false)}
                        className="block px-4 py-3 hover:bg-blue-50 transition text-sm font-medium border-b last:border-b-0 border-gray-100"
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              
              <button className="px-4 md:px-6 py-3 hover:bg-blue-700 transition text-sm md:text-base whitespace-nowrap">
                Deals
              </button>
              <button className="px-4 md:px-6 py-3 hover:bg-blue-700 transition text-sm md:text-base whitespace-nowrap">
                New Arrivals
              </button>
              <button className="px-4 md:px-6 py-3 hover:bg-blue-700 transition text-sm md:text-base whitespace-nowrap">
                Brands
              </button>
              <button className="px-4 md:px-6 py-3 hover:bg-blue-700 transition text-sm md:text-base whitespace-nowrap">
                Blog
              </button>
              <button className="px-4 md:px-6 py-3 hover:bg-blue-700 transition text-sm md:text-base whitespace-nowrap">
                Contact Us
              </button>
            </div>

            {/* Mobile Menu Button - Visible only on mobile */}
            <div className="md:hidden flex items-center justify-between py-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex items-center space-x-2 text-white hover:text-yellow-500 transition"
              >
                <Menu className="w-6 h-6" />
                <span className="font-semibold">Menu</span>
              </button>
              <span className="text-sm text-white">Browse Categories</span>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <>
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-[60] md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="fixed left-0 top-0 h-full w-80 bg-white shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out md:hidden overflow-y-auto">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-800 to-blue-900">
                  <h2 className="text-xl font-bold text-white">Menu</h2>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-white hover:text-yellow-500 transition"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                  <Link
                    to="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 bg-yellow-500 text-gray-900 font-semibold hover:bg-yellow-600 transition border-b"
                  >
                    Home
                  </Link>

                  {/* Electronics Mobile Dropdown */}
                  <div className="border-b">
                    <button
                      onClick={() => setElectronicsOpen(!electronicsOpen)}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition"
                    >
                      <span className="font-medium">Electronics</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${electronicsOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {electronicsOpen && (
                      <div className={mobileDropdownClasses}>
                        {electronicsCategories.map((category, index) => (
                          <Link
                            key={index}
                            to="/coming-soon"
                            onClick={() => {
                              setElectronicsOpen(false);
                              setMobileMenuOpen(false);
                            }}
                            className="block px-4 py-2 text-sm hover:bg-gray-100 transition border-l-2 border-blue-500"
                          >
                            {category}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Gardening Mobile Dropdown */}
                  <div className="border-b">
                    <button
                      onClick={() => setGardeningOpen(!gardeningOpen)}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition"
                    >
                      <span className="font-medium">Gardening</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${gardeningOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {gardeningOpen && (
                      <div className={mobileDropdownClasses}>
                        {gardeningCategories.map((category, index) => (
                          <Link
                            key={index}
                            to="/coming-soon"
                            onClick={() => {
                              setGardeningOpen(false);
                              setMobileMenuOpen(false);
                            }}
                            className="block px-4 py-2 text-sm hover:bg-gray-100 transition border-l-2 border-green-500"
                          >
                            {category}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition border-b"
                  >
                    Deals
                  </button>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition border-b"
                  >
                    New Arrivals
                  </button>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition border-b"
                  >
                    Brands
                  </button>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition border-b"
                  >
                    Blog
                  </button>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition border-b"
                  >
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </header>

      {isCartOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out animate-slide-in">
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