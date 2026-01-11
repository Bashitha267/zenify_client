import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Plus, Minus, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw } from 'lucide-react';
import { products } from '../data';
import { useCart } from '../context/CartContext';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id || '0'));
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <Link to="/products" className="text-blue-600 hover:text-blue-800">
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  const images = product.images || [product.image];

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
          <nav className="flex items-center space-x-2 text-xs md:text-sm text-gray-500 overflow-x-auto">
            <Link to="/" className="hover:text-blue-600 whitespace-nowrap">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-blue-600">Electronics</Link>
            <span>/</span>
            <Link to="/products?category=smart-home" className="hover:text-blue-600">Smart Home</Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
              <div className="grid grid-cols-4 gap-2 md:gap-4">
                <div className="space-y-2 md:space-y-3">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`border-2 rounded-lg overflow-hidden transition ${
                        selectedImage === index ? 'border-blue-600' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-16 md:h-20 object-cover" />
                    </button>
                  ))}
                </div>

                <div className="col-span-3">
                  <div className="relative rounded-lg overflow-hidden bg-gray-50">
                    <img
                      src={images[selectedImage]}
                      alt={product.name}
                      className="w-full h-64 md:h-96 object-contain"
                    />
                    {product.badge && (
                      <span className="absolute top-4 right-4 bg-yellow-500 text-gray-900 text-xs md:text-sm font-bold px-3 md:px-4 py-1 md:py-2 rounded-full">
                        {product.badge}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 mt-4 md:mt-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Product Information</h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-4 text-sm md:text-base">{product.description}</p>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <span className="text-green-600 mt-1">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-4 md:mt-6">
              <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 text-center">
                <div className="bg-green-100 rounded-full p-3 md:p-4 inline-block mb-2 md:mb-3">
                  <Truck className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm md:text-base">Free Shipping</h3>
                <p className="text-xs md:text-sm text-gray-600">Free shipping on orders over $100</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 text-center">
                <div className="bg-blue-100 rounded-full p-3 md:p-4 inline-block mb-2 md:mb-3">
                  <Shield className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm md:text-base">1 Year Warranty</h3>
                <p className="text-xs md:text-sm text-gray-600">1-year warranty coverage</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 text-center">
                <div className="bg-orange-100 rounded-full p-3 md:p-4 inline-block mb-2 md:mb-3">
                  <RotateCcw className="w-6 h-6 md:w-8 md:h-8 text-orange-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Money Back Guarantee</h3>
                <p className="text-sm text-gray-600">15-day money back guarantee</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 lg:sticky lg:top-24">
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">{product.name}</h1>

              <div className="flex items-center mb-3 md:mb-4">
                <div className="flex text-yellow-400 text-base md:text-lg">
                  {'★'.repeat(Math.floor(product.rating))}
                  {'☆'.repeat(5 - Math.floor(product.rating))}
                </div>
                <span className="text-xs md:text-sm text-gray-500 ml-2">
                  ({product.reviews} customer reviews)
                </span>
              </div>

              <div className="flex items-center space-x-2 md:space-x-3 mb-4 md:mb-6 flex-wrap">
                <span className="text-3xl md:text-4xl font-bold text-green-600">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg md:text-xl text-gray-400 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                    {product.badge && (
                      <span className="bg-yellow-500 text-gray-900 text-sm font-bold px-3 py-1 rounded-full">
                        {product.badge}
                      </span>
                    )}
                  </>
                )}
              </div>

              <div className="border-t border-b py-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-gray-900">Quantity:</span>
                  <div className="flex items-center space-x-3 border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-gray-100 transition"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-gray-100 transition"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-4 rounded-lg transition flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to cart</span>
                </button>
              </div>

              <div className="flex space-x-2 md:space-x-3 mb-4 md:mb-6">
                <button className="flex-1 border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-2 md:py-3 rounded-lg transition flex items-center justify-center space-x-2 text-sm md:text-base">
                  <Heart className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="hidden sm:inline">Wishlist</span>
                </button>
                <button className="flex-1 border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-2 md:py-3 rounded-lg transition flex items-center justify-center space-x-2 text-sm md:text-base">
                  <Share2 className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="hidden sm:inline">Compare</span>
                </button>
              </div>

              {product.details && (
                <div className="border-t pt-4 md:pt-6">
                  <h3 className="font-bold text-base md:text-lg text-gray-900 mb-3 md:mb-4">Product Details</h3>
                  <div className="space-y-2 md:space-y-3">
                    {Object.entries(product.details).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-100 text-sm md:text-base">
                        <span className="text-gray-600 font-medium">{key}:</span>
                        <span className="text-gray-900 font-semibold">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products
              .filter((p) => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/product/${relatedProduct.id}`}
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition group overflow-hidden"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-12">
                      {relatedProduct.name}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-blue-600">
                        ${relatedProduct.price.toFixed(2)}
                      </span>
                      {relatedProduct.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ${relatedProduct.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
