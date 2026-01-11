import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { products } from '../data';
import { SlidersHorizontal } from 'lucide-react';

export const Products = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = products.filter((product) => {
    if (category && product.category !== category) return false;
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            {category ? category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ') : 'All Products'}
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">
            {sortedProducts.length} products found
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 md:py-8">
        <div className="flex gap-4 md:gap-8">
          <aside className="w-64 flex-shrink-0 hidden lg:block">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <div className="flex items-center space-x-2 mb-6">
                <SlidersHorizontal className="w-5 h-5" />
                <h3 className="font-bold text-lg">Filters</h3>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Price Range</h4>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Sort By</h4>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Categories</h4>
                <div className="space-y-2">
                  <Link
                    to="/products"
                    className={`block py-2 px-3 rounded-lg transition ${
                      !category ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-100'
                    }`}
                  >
                    All Products
                  </Link>
                  <Link
                    to="/products?category=electronics"
                    className={`block py-2 px-3 rounded-lg transition ${
                      category === 'electronics' ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-100'
                    }`}
                  >
                    Electronics
                  </Link>
                  <Link
                    to="/products?category=smart-home"
                    className={`block py-2 px-3 rounded-lg transition ${
                      category === 'smart-home' ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-100'
                    }`}
                  >
                    Smart Home
                  </Link>
                  <Link
                    to="/products?category=power-tools"
                    className={`block py-2 px-3 rounded-lg transition ${
                      category === 'power-tools' ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-100'
                    }`}
                  >
                    Power Tools
                  </Link>
                  <Link
                    to="/products?category=gardening"
                    className={`block py-2 px-3 rounded-lg transition ${
                      category === 'gardening' ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-100'
                    }`}
                  >
                    Gardening
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition group overflow-hidden"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-56 object-cover group-hover:scale-110 transition duration-300"
                    />
                    {product.badge && (
                      <span className="absolute top-3 right-3 bg-yellow-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-12">
                      {product.name}
                    </h3>
                    <div className="flex items-center mb-3">
                      <div className="flex text-yellow-400 text-sm">
                        {'★'.repeat(Math.floor(product.rating))}
                        {'☆'.repeat(5 - Math.floor(product.rating))}
                      </div>
                      <span className="text-sm text-gray-500 ml-2">
                        ({product.reviews})
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 mb-3">
                      <span className="text-2xl font-bold text-blue-600">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold py-2 rounded-lg transition">
                      View Details
                    </button>
                  </div>
                </Link>
              ))}
            </div>

            {sortedProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
