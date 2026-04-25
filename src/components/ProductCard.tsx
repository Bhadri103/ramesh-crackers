import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Eye, Star } from 'lucide-react';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const calculateTotal = () => {
    return (product.discountedPrice * quantity).toFixed(2);
  };

  const discountPercentage = Math.round(
    ((product.actualPrice - product.discountedPrice) / product.actualPrice) * 100
  );
  const API_BASE_URL_FOR_IMAGES = "https://admin.rameshcrackers.in";
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
   src={product.image ? `${API_BASE_URL_FOR_IMAGES}${product.image}` : logo}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
            -{discountPercentage}%
          </div>
        )}

        {/* Quick Actions */}
 
      </div>

      {/* Product Details */}
      <div className="p-4">
        <div className="mb-2">
          <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2 h-10">
            {product.name}
          </h3>
          <p className="text-xs text-gray-600">{product.content}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < product.rating
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600 ml-1">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-orange-600">
              ₹{product.discountedPrice}
            </span>
            {product.actualPrice > product.discountedPrice && (
              <span className="text-sm text-gray-500 line-through">
                ₹{product.actualPrice}
              </span>
            )}
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="mb-3">
          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600">Qty:</label>
            <div className="flex items-center border border-gray-300 rounded">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-2 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
              >
                -
              </button>
              <span className="px-3 py-1 text-sm font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-2 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
              >
                +
              </button>
            </div>
          </div>
          <div className="text-right mt-1">
            <span className="text-sm font-semibold text-gray-900">
              Total: ₹{calculateTotal()}
            </span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-md font-medium transition-colors flex items-center justify-center">
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;