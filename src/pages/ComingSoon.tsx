import { Link } from 'react-router-dom';
import { Clock, ArrowLeft } from 'lucide-react';

export const ComingSoon = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 flex items-center justify-center">
            <Clock className="w-12 h-12 md:w-16 md:h-16 text-blue-600 animate-pulse" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Coming Soon
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            We're working hard to bring you this amazing feature. Stay tuned for updates!
          </p>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8">
            <p className="text-gray-700 text-sm md:text-base">
              This page is currently under construction. We're adding new products and categories to serve you better.
            </p>
          </div>
          
          <Link
            to="/"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold px-8 py-4 rounded-xl transition transform hover:scale-105 shadow-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
