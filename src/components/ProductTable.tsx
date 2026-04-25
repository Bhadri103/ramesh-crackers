import React, { useState, useEffect } from "react"; 
import { Search, ShoppingCart, Plus, Minus, Calculator, AlertCircle, X, Filter } from "lucide-react";

interface Category {
  _id: string;
  name: string;
  slug: string;
}

interface Product {
  _id: string;
  name: string;
  image: string;
  content: string;
  price: number;
  discount: number;
  category: Category;
  actualPrice: number;
  discountedPrice: number;
}

interface ProductTableProps {
  products: Product[];
  categories: Category[];
  searchTerm: string;
  selectedCategoryId: string;
  sortConfig: { key: string; direction: "asc" | "desc" };
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  onSearch: (term: string) => void;
  onCategoryChange: (categoryId: string) => void;
  onSort: (key: string) => void;
  onPageChange: (page: number) => void;
  onAddToCart?: (product: Product, quantity: number) => void;
  onApplyFilters?: () => void;
}

interface CartItem {
  product: Product;
  quantity: number;
  total: number;
}

const ProductTable: React.FC<ProductTableProps> = ({
  products = [],
  categories = [],
  searchTerm = "",
  selectedCategoryId = "all",
  sortConfig = { key: "", direction: "asc" },
  currentPage = 1,
  totalPages = 1,
  totalProducts = 0,
  onSearch,
  onCategoryChange,
  onSort,
  onPageChange,
  onAddToCart,
  onApplyFilters,
}) => {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [showFilters, setShowFilters] = useState(false);
  const API_BASE_URL_FOR_IMAGES = "https://admin.rameshcrackers.in";

  useEffect(() => {
    const initialQuantities: { [key: string]: number } = {};
    products.forEach((product) => {
      initialQuantities[product._id] = quantities[product._id] || 1;
    });
    setQuantities(initialQuantities);
  }, [products]);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (isNaN(newQuantity) || newQuantity < 1) {
      setErrorMessage("Quantity must be at least 1.");
      return;
    }
    if (newQuantity > 100) {
      setErrorMessage("Maximum quantity is 100 per item.");
      return;
    }
    setErrorMessage("");
    setQuantities((prev) => ({
      ...prev,
      [productId]: newQuantity,
    }));
  };

  const handleAddToCartLocal = (product: Product) => {
    const quantity = quantities[product._id] || 1;
    if (quantity < 1) {
      setErrorMessage("Please select a valid quantity.");
      return;
    }
    setCart((prev) => {
      const existingItem = prev.find((item) => item.product._id === product._id);
      if (existingItem) {
        return prev.map((item) =>
          item.product._id === product._id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                total: (item.quantity + quantity) * product.discountedPrice,
              }
            : item
        );
      }
      return [
        ...prev,
        { product, quantity, total: product.discountedPrice * quantity },
      ];
    });
    if (onAddToCart) {
      onAddToCart(product, quantity);
    }
    setErrorMessage(`Added ${quantity} ${product.name} to cart!`);
    setTimeout(() => setErrorMessage(""), 3000);
  };

  const calculateTotal = (product: Product) => {
    const quantity = quantities[product._id] || 1;
    return (product.discountedPrice * quantity).toFixed(2);
  };

  const getDiscountPercentage = (product: Product) => {
    if (product.actualPrice === 0) return 0;
    return Math.round(
      ((product.actualPrice - product.discountedPrice) / product.actualPrice) * 100
    );
  };

  const getTotalCartValue = () => {
    return cart.reduce((sum, item) => sum + item.total, 0).toFixed(2);
  };

  // Handle search with immediate update
  const handleSearchChange = (term: string) => {
    onSearch(term);
    // Trigger filter application if callback exists
    if (onApplyFilters) {
      setTimeout(() => onApplyFilters(), 300);
    }
  };

  // Handle category change with immediate update
  const handleCategoryChange = (categoryId: string) => {
    onCategoryChange(categoryId);
    // Trigger filter application if callback exists
    if (onApplyFilters) {
      setTimeout(() => onApplyFilters(), 100);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md max-w-7xl mx-auto">
      <div className="bg-orange-600 p-4">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-white">
              <h2 className="text-2xl font-bold">Fireworks Shop</h2>
              <p className="text-sm text-orange-100">Premium Fireworks for Every Celebration</p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="sm:hidden flex items-center px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              <Filter className="h-4 w-4 mr-2" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>
          </div>
          <div className={`${showFilters ? "block" : "hidden sm:block"}`}>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-200 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search fireworks..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white text-gray-800 border border-orange-500 rounded-md focus:ring-2 focus:ring-orange-400 focus:border-transparent placeholder-gray-400"
                  aria-label="Search products"
                />
              </div>
              <select
                value={selectedCategoryId}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="px-4 py-2 bg-white text-gray-800 border border-orange-500 rounded-md focus:ring-2 focus:ring-orange-400 focus:border-transparent cursor-pointer"
                aria-label="Select category"
              >
                <option value="all">All Fireworks</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div
          className={`p-3 flex items-center justify-between ${
            errorMessage.includes("Added") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5" />
            <span>{errorMessage}</span>
          </div>
          <button
            onClick={() => setErrorMessage("")}
            className="p-1 hover:bg-gray-200 rounded-full"
            aria-label="Close message"
            title="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {cart.length > 0 && (
        <div className="bg-green-100 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="h-5 w-5 text-green-600" />
              <span className="text-green-800 font-medium">
                Cart: {cart.length} items • Total: ₹{getTotalCartValue()}
              </span>
            </div>
            <button
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium"
              aria-label="View cart"
              title="View cart"
            >
              View Cart
            </button>
          </div>
        </div>
      )}

      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Image</th>
              <th
                className="px-4 py-3 text-left text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-100"
                onClick={() => onSort("name")}
                title="Sort by name"
              >
                Product Name
                {sortConfig.key === "name" && (
                  <span className="ml-1">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </th>
              <th
                className="px-4 py-3 text-left text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-100"
                onClick={() => onSort("price")}
                title="Sort by price"
              >
                Price
                {sortConfig.key === "price" && (
                  <span className="ml-1">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">Quantity</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">
                <Calculator className="h-4 w-4 inline mr-1" />
                Total
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-500 text-base">
                  No fireworks found. Try a different search or category.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <img
                      src={product.image ? `${API_BASE_URL_FOR_IMAGES}${product.image}` : "https://via.placeholder.com/48"}
                      alt={product.name}
                      className="h-12 w-12 rounded-md object-cover"
                      onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/48")}
                    />
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-lg font-medium text-gray-800">{product.name}</div>
                    <div className="text-sm text-gray-500">{product.category?.name || "N/A"}</div>
                    {getDiscountPercentage(product) > 0 && (
                      <div className="text-xs text-green-600 mt-1">{getDiscountPercentage(product)}% OFF</div>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold text-orange-600">₹{product.discountedPrice.toFixed(2)}</span>
                      {product.actualPrice > product.discountedPrice && (
                        <span className="text-sm text-gray-500 line-through">₹{product.actualPrice.toFixed(2)}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => handleQuantityChange(product._id, (quantities[product._id] || 1) - 1)}
                        className="p-2 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50"
                        disabled={(quantities[product._id] || 1) <= 1}
                        aria-label={`Decrease quantity of ${product.name}`}
                        title="Decrease quantity"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        type="number"
                        min="1"
                        max="100"
                        value={quantities[product._id] || 1}
                        onChange={(e) => handleQuantityChange(product._id, parseInt(e.target.value) || 1)}
                        className="w-16 text-center border border-gray-300 rounded-md py-2 text-sm focus:ring-2 focus:ring-orange-400"
                        aria-label={`Quantity of ${product.name}`}
                      />
                      <button
                        onClick={() => handleQuantityChange(product._id, (quantities[product._id] || 1) + 1)}
                        className="p-2 bg-gray-200 rounded-md hover:bg-gray-300"
                        aria-label={`Increase quantity of ${product.name}`}
                        title="Increase quantity"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="text-lg font-semibold text-green-600">₹{calculateTotal(product)}</div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <button
                      onClick={() => handleAddToCartLocal(product)}
                      className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-md flex items-center space-x-1 mx-auto"
                      aria-label={`Add ${product.name} to cart`}
                      title="Add to cart"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span>Add</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="md:hidden grid gap-4 p-4">
        {products.length === 0 ? (
          <div className="text-center text-gray-500 text-base py-6">
            No fireworks found. Try a different search or category.
          </div>
        ) : (
          products.map((product) => (
            <div key={product._id} className="bg-white border border-gray-200 rounded-md p-4">
              <div className="flex gap-4">
                <img
                  src={product.image ? `${API_BASE_URL_FOR_IMAGES}${product.image}` : "https://via.placeholder.com/80"}
                  alt={product.name}
                  className="h-20 w-20 rounded-md object-cover"
                  onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/80")}
                />
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-800">{product.name}</h3>
                  <p className="text-sm text-gray-500">{product.category?.name || "N/A"}</p>
                  {getDiscountPercentage(product) > 0 && (
                    <p className="text-xs text-green-600 mt-1">{getDiscountPercentage(product)}% OFF</p>
                  )}
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-lg font-semibold text-orange-600">₹{product.discountedPrice.toFixed(2)}</span>
                    {product.actualPrice > product.discountedPrice && (
                      <span className="text-sm text-gray-500 line-through">₹{product.actualPrice.toFixed(2)}</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 mt-3">
                    <button
                      onClick={() => handleQuantityChange(product._id, (quantities[product._id] || 1) - 1)}
                      className="p-2 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50"
                      disabled={(quantities[product._id] || 1) <= 1}
                      aria-label={`Decrease quantity of ${product.name}`}
                      title="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={quantities[product._id] || 1}
                      onChange={(e) => handleQuantityChange(product._id, parseInt(e.target.value) || 1)}
                      className="w-16 text-center border border-gray-300 rounded-md py-2 text-sm focus:ring-2 focus:ring-orange-400"
                      aria-label={`Quantity of ${product.name}`}
                    />
                    <button
                      onClick={() => handleQuantityChange(product._id, (quantities[product._id] || 1) + 1)}
                      className="p-2 bg-gray-200 rounded-md hover:bg-gray-300"
                      aria-label={`Increase quantity of ${product.name}`}
                      title="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="text-lg font-semibold text-green-600 mt-2">Total: ₹{calculateTotal(product)}</div>
                  <button
                    onClick={() => handleAddToCartLocal(product)}
                    className="mt-3 w-full bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-md flex items-center justify-center space-x-1"
                    aria-label={`Add ${product.name} to cart`}
                    title="Add to cart"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="bg-gray-50 px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
        <div className="text-sm text-gray-600">
          Showing {products.length} of {totalProducts} fireworks
        </div>
        <div className="flex space-x-2 items-center">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-orange-100 text-orange-600 rounded-md hover:bg-orange-200 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Previous page"
            title="Previous page"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600 px-2">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-orange-100 text-orange-600 rounded-md hover:bg-orange-200 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next page"
            title="Next page"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductTable;