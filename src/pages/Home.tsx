import { Link } from 'react-router-dom';
import { Laptop, Flower2, Drill, Lightbulb, Leaf, TreePine, Menu, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data';

export const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* <div className="bg-yellow-100 border-b border-yellow-200 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center space-x-6">
          <button className="flex items-center space-x-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded font-semibold hover:bg-yellow-600 transition">
            <Menu className="w-5 h-5" />
            <span>SHOP BY CATEGORY</span>
          </button>
          <div className="flex items-center space-x-6 overflow-x-auto">
            <Link to="/products?category=electronics" className="flex items-center space-x-2 hover:text-blue-600 transition whitespace-nowrap">
              <Laptop className="w-5 h-5 text-blue-600" />
              <span className="font-medium">Electronics</span>
            </Link>
            <button className="flex items-center space-x-2 hover:text-green-600 transition whitespace-nowrap">
              <Flower2 className="w-5 h-5 text-green-600" />
              <span className="font-medium">Gardening</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-orange-600 transition whitespace-nowrap">
              <Drill className="w-5 h-5 text-orange-600" />
              <span className="font-medium">Power Tools</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-yellow-600 transition whitespace-nowrap">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <span className="font-medium">Smart Home</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-green-700 transition whitespace-nowrap">
              <Leaf className="w-5 h-5 text-green-700" />
              <span className="font-medium">Fertilizers</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-green-800 transition whitespace-nowrap">
              <TreePine className="w-5 h-5 text-green-800" />
              <span className="font-medium">Outdoor Decor</span>
            </button>
          </div>
        </div>
      </div> */}

      <div className="max-w-7xl mx-auto px-4 py-4 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
          <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6 md:p-12 relative overflow-hidden min-h-[250px] md:min-h-[320px]">
            <div className="relative z-10">
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
                Upgrade and Save on<br />Latest Electronics
              </h2>
              <p className="text-gray-700 mb-4 md:mb-6 text-base md:text-lg">
                Explore our collection of new tech<br className="hidden md:block" />products at great prices.
              </p>
              <Link
                to="/products"
                className="inline-block bg-blue-800 hover:bg-blue-900 text-white font-semibold px-6 md:px-8 py-2 md:py-3 rounded-lg transition text-sm md:text-base"
              >
                Shop Now
              </Link>
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-40 md:w-52 h-64 md:h-80 hidden sm:block">
              <img
                src="https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600"
                alt="Laptop"
                className="w-full h-full object-cover rounded-lg "
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-100 to-yellow-100 rounded-2xl p-6 md:p-12 relative overflow-hidden min-h-[250px] md:min-h-[320px]">
            <div className="relative z-10">
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
                Grow Your Green<br />Space This Spring
              </h2>
              <p className="text-gray-700 mb-4 md:mb-6 text-base md:text-lg">
                Limited time deals on garden<br className="hidden md:block" />essentials.
              </p>
              <button className="inline-block bg-green-800 hover:bg-green-900 text-white font-semibold px-6 md:px-8 py-2 md:py-3 rounded-lg transition text-sm md:text-base">
                Shop Now
              </button>
            </div>
            <div className="absolute right-0 bottom-0 w-56 md:w-72 h-64 md:h-80 hidden sm:block">
              <img
                src="https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Gardening"
                className="w-full h-full object-cover rounded-lg "
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8 mb-8 md:mb-12">
          <div className="flex items-center justify-between mb-4 md:mb-8">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">Browse by Category</h3>
            <div className="flex space-x-2 hidden md:flex">
              <button className="p-2 hover:bg-gray-100 rounded-full transition">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            <Link
              to="/products?category=electronics"
              className="bg-blue-50 hover:bg-blue-100 rounded-xl p-3 md:p-6 text-center transition group"
            >
              <div className="bg-white rounded-lg p-2 md:p-4 mb-2 md:mb-4 inline-block group-hover:scale-110 transition">
                <Laptop className="w-8 h-8 md:w-12 md:h-12 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 text-xs md:text-base">Electronics</h4>
            </Link>

            <button className="bg-green-50 hover:bg-green-100 rounded-xl p-3 md:p-6 text-center transition group">
              <div className="bg-white rounded-lg p-2 md:p-4 mb-2 md:mb-4 inline-block group-hover:scale-110 transition">
                <Flower2 className="w-8 h-8 md:w-12 md:h-12 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 text-xs md:text-base">Gardening</h4>
            </button>

            <button className="bg-orange-50 hover:bg-orange-100 rounded-xl p-3 md:p-6 text-center transition group">
              <div className="bg-white rounded-lg p-2 md:p-4 mb-2 md:mb-4 inline-block group-hover:scale-110 transition">
                <Drill className="w-8 h-8 md:w-12 md:h-12 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-900 text-xs md:text-base">Power Tools</h4>
            </button>

            <Link
              to="/products?category=smart-home"
              className="bg-yellow-50 hover:bg-yellow-100 rounded-xl p-3 md:p-6 text-center transition group"
            >
              <div className="bg-white rounded-lg p-2 md:p-4 mb-2 md:mb-4 inline-block group-hover:scale-110 transition">
                <Lightbulb className="w-8 h-8 md:w-12 md:h-12 text-yellow-600" />
              </div>
              <h4 className="font-semibold text-gray-900 text-xs md:text-base">Smart Home</h4>
            </Link>

            <button className="bg-green-50 hover:bg-green-100 rounded-xl p-3 md:p-6 text-center transition group">
              <div className="bg-white rounded-lg p-2 md:p-4 mb-2 md:mb-4 inline-block group-hover:scale-110 transition">
                <Leaf className="w-8 h-8 md:w-12 md:h-12 text-green-700" />
              </div>
              <h4 className="font-semibold text-gray-900 text-xs md:text-base">Fertilizers</h4>
            </button>

            <button className="bg-emerald-50 hover:bg-emerald-100 rounded-xl p-3 md:p-6 text-center transition group">
              <div className="bg-white rounded-lg p-2 md:p-4 mb-2 md:mb-4 inline-block group-hover:scale-110 transition">
                <TreePine className="w-8 h-8 md:w-12 md:h-12 text-emerald-700" />
              </div>
              <h4 className="font-semibold text-gray-900 text-xs md:text-base">Outdoor Decor</h4>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">Featured Products</h3>
              <Link to="/products" className="text-blue-600 hover:text-blue-800 font-semibold text-sm md:text-base">
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {products.slice(0, 6).map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition group overflow-hidden"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition duration-300"
                    />
                    {product.badge && (
                      <span className="absolute top-3 right-3 bg-yellow-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-12">
                      {product.name}
                    </h4>
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400">
                        {'★'.repeat(Math.floor(product.rating))}
                        {'☆'.repeat(5 - Math.floor(product.rating))}
                      </div>
                      <span className="text-sm text-gray-500 ml-2">
                        ({product.reviews})
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-blue-600">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl p-6 md:p-8 h-fit lg:sticky lg:top-24">
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-600 mb-2">20%</div>
              <div className="text-3xl font-bold text-gray-900 mb-4">SALE OFF</div>
              <img
                src="https://images.pexels.com/photos/5691621/pexels-photo-5691621.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Power Drill"
                className="w-full h-48 object-contain mb-4"
              />
              <h4 className="font-bold text-xl text-gray-900 mb-4">
                Cordless<br />Power Drills
              </h4>
              <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-2 rounded-lg transition">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
