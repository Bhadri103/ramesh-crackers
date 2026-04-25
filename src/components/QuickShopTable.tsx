import React from "react";
import logo from "../images/logo.png";
import {
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Calculator,
  Download,
} from "lucide-react";
import { Link } from "react-router-dom";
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
  price: number; // Original price from backend
  discount: number; // Discount percentage from backend
  category: Category; // Nested category object
  // Frontend calculated properties (must be present as they are used):
  actualPrice: number;
  discountedPrice: number;
}

interface ProductTableProps {
  products: Product[];
  categories: Category[]; // Array of Category objects (expected from backend)
  searchTerm: string;
  selectedCategoryId: string; // The _id of the selected category or 'all'
  sortConfig: { key: string; direction: "asc" | "desc" };
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  onSearch: (term: string) => void;
  onCategoryChange: (categoryId: string) => void;
  onSort: (key: string) => void;
  onPageChange: (page: number) => void;
  onAddToCart?: (product: Product, quantity: number) => void; // Optional, called when add button is clicked
}

interface CartItem {
  product: Product;
  quantity: number;
  total: number;
}

const ProductTable: React.FC<ProductTableProps> = ({
  products = [], // Default to empty array
  categories = [], // Default to empty array
  searchTerm = "", // Add default value
  selectedCategoryId = "all", // Add default value
  sortConfig = { key: "", direction: "asc" }, // Add default value - THIS IS THE FIX
  currentPage = 1, // Add default value
  totalPages = 1, // Add default value
  totalProducts = 0, // Add default value
  onSearch,
  onCategoryChange,
  onSort,
  onAddToCart,
  onPageChange,
}) => {
  // State for managing quantities per product in the table
  const [quantities, setQuantities] = React.useState<{ [key: string]: number }>(
    {}
  );
  // Local cart state for displaying cart summary (this could be lifted to context/global state)
  const [cart, setCart] = React.useState<CartItem[]>([]);

  // Initialize quantities for products when the `products` prop changes
  // This ensures quantities are reset or initialized for new product lists (e.g., after search/filter/pagination)
  React.useEffect(() => {
    const initialQuantities: { [key: string]: number } = {};
    products.forEach((product) => {
      // Only set if not already present, to avoid resetting user's quantity changes
      // or set always to 1 if you want them to reset on every product list change
      if (quantities[product._id] === undefined) {
        initialQuantities[product._id] = 1;
      } else {
        initialQuantities[product._id] = quantities[product._id];
      }
    });
    setQuantities(initialQuantities);
  }, [products]); // Dependency array: run when `products` array reference changes

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return; // Prevent quantity from going below 1
    setQuantities((prev) => ({
      ...prev,
      [productId]: newQuantity,
    }));
  };

  const handleAddToCartLocal = (product: Product) => {
    const quantity = quantities[product._id] || 1; // Get current quantity for this product

    // Update local cart state (for the summary display)
    setCart((prev) => {
      const existingItem = prev.find(
        (item) => item.product._id === product._id
      );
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
  };

  const calculateTotal = (product: Product) => {
    const quantity = quantities[product._id] || 1;
    return (product.discountedPrice * quantity).toFixed(2);
  };

  const getDiscountPercentage = (product: Product) => {
    if (product.actualPrice === 0) return 0; // Avoid division by zero
    return Math.round(
      ((product.actualPrice - product.discountedPrice) / product.actualPrice) *
        100
    );
  };

  const getTotalCartValue = () => {
    return cart.reduce((sum, item) => sum + item.total, 0).toFixed(2);
  };
  const API_BASE_URL_FOR_IMAGES = "https://admin.rameshcrackers.in";

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-7xl mx-auto"> 
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Image
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => onSort && onSort("name")}
              >
                Product Name
                {sortConfig.key === "name" && (
                  <span className="ml-1">
                    {sortConfig.direction === "asc" ? "↑" : "↓"}
                  </span>
                )}
              </th>

              <th
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => onSort && onSort("price")} // Still sort by 'price' for discounted as it's derived
              >
                Sale Price
                {sortConfig.key === "price" && (
                  <span className="ml-1">
                    {sortConfig.direction === "asc" ? "↑" : "↓"}
                  </span>
                )}
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                <Calculator className="h-4 w-4 inline mr-1" />
                Total
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-4 text-center text-gray-500">
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product, index) => (
                <tr
                  key={product._id}
                  className={`hover:bg-orange-50 transition-colors ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-4 py-4 whitespace-nowrap">
                     {" "}
                    <img
                      src={
                        product.image
                          ? `${API_BASE_URL_FOR_IMAGES}${product.image}`
                          : logo
                      }
                      alt={product.name}
                      className="h-12 w-12 rounded-lg object-cover shadow-sm"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {product.name}
                    </div>
                    <div className="text-xs text-gray-500 capitalize">
                      {product.category?.name || "N/A"}{" "}
                      {/* Use optional chaining in case category is null/undefined */}
                    </div>
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="text-lg font-bold text-orange-600">
                      ₹{product.discountedPrice.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            product._id,
                            (quantities[product._id] || 1) - 1
                          )
                        }
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                        disabled={(quantities[product._id] || 1) <= 1}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={quantities[product._id] || 1}
                        onChange={(e) =>
                          handleQuantityChange(
                            product._id,
                            parseInt(e.target.value) || 1
                          )
                        }
                        className="w-16 text-center border border-gray-300 rounded-md py-1 text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            product._id,
                            (quantities[product._id] || 1) + 1
                          )
                        }
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-center">
                    <div className="text-lg font-bold text-green-600">
                      ₹{calculateTotal(product)}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-center">
                    <button
                      onClick={() => handleAddToCartLocal(product)}
                      className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors flex items-center space-x-1 mx-auto"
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
      <div className="bg-gray-50 px-6 py-4 border-t flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
        <div className="text-sm text-gray-600">
          Showing {products.length} of {totalProducts} products
        </div>
        <div className="flex space-x-3 items-center">
          <button
            onClick={() => onPageChange && onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="text-sm text-gray-700">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => onPageChange && onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductTable;
