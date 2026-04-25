import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import ProductTable from "../components/ProductTable";
import axios from "axios";
import { Filter, Grid, List, Search, Table } from "lucide-react";
import ProductCard from "../components/ProductCard"; // Assuming you have this component

import { useCart } from "../context/CartContext"; // <--- ADD THIS IMPORT

// Define the interfaces for Product and Category
interface Category {
  _id: string;
  name: string;
  slug: string;
}

interface Product {
  _id: string;
  name: string;
  image: string; // URL to the product image
  content: string;
  price: number; // Original price from backend
  discount: number; // Discount percentage from backend
  category: Category; // Nested category object
  // Frontend calculated properties:
  actualPrice: number;
  discountedPrice: number;
  // Add other properties as they come from your backend Product schema
  description: string;
  rating: number; // Assuming you have a rating for sorting
}

// IMPORTANT: Adjust this to your backend API base URL
const API_BASE_URL = "https://admin.rameshcrackers.in/api";

const ProductsPage: React.FC = () => {
  const { category: urlCategorySlug } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalProducts, setTotalProducts] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10); // Number of products per page, adjust as needed

  // TEMPORARY filter states (these change as user interacts, but don't trigger API immediately)
  const [tempSearchTerm, setTempSearchTerm] = useState<string>("");
  const [tempSelectedCategoryId, setTempSelectedCategoryId] =
    useState<string>("all");
  const [tempSortConfig, setTempSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  }>({ key: "name", direction: "asc" });
  const [tempPriceRange, setTempPriceRange] = useState({ min: 0, max: 2000 });

  // APPLIED filter states (these trigger API call when changed)
  const [appliedFilters, setAppliedFilters] = useState({
    searchTerm: "",
    selectedCategoryId: "all",
    sortConfig: { key: "name", direction: "asc" },
    priceRange: { min: 0, max: 2000 },
  });

  // Frontend-only display states
  const [viewMode, setViewMode] = useState<"grid" | "list" | "table">("table");
  const [showFilters, setShowFilters] = useState(false);

  // Get addToCart from CartContext
  const { addToCart } = useCart(); // <--- ADD THIS LINE

  // --- Category Name Helper ---
  const getCategoryName = (categoryId: string) => {
    if (categoryId === "all") return "All Products";
    const cat = categories.find((c) => c._id === categoryId);
    return cat ? cat.name : "Unknown Category";
  };

  // --- Fetch Categories ---
  const fetchCategories = useCallback(async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/categories?active=true`
      );
      setCategories(response.data);

      // If a category slug is in the URL, try to find its ID and set it
      // This will set the initial applied filter for the category
      if (urlCategorySlug && response.data.length > 0) {
        const matchingCategory = response.data.find(
          (cat: Category) => cat.slug === urlCategorySlug
        );
        if (matchingCategory) {
          setTempSelectedCategoryId(matchingCategory._id);
          // Set the applied filter for initial load based on URL
          setAppliedFilters((prev) => ({
            ...prev,
            selectedCategoryId: matchingCategory._id,
          }));
        }
      }
    } catch (err) {
      console.error("Error fetching categories:", err);
      setError("Failed to load categories. Please refresh the page.");
    }
  }, [urlCategorySlug]);

  // --- Fetch Products ---
  // This useCallback depends on the primitive values from appliedFilters and pagination.
  // This ensures it only re-memoizes and allows the useEffect to trigger when these specific values change.
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null); // Clear previous errors
    console.log("--- fetchProducts called ---"); // Debug log
    console.log("Current Page:", currentPage); // Debug log
    console.log("Applied Filters:", appliedFilters); // Debug log
    console.log("----------------------------"); // Debug log

    try {
      const params: { [key: string]: any } = {
        page: currentPage,
        limit: limit,
        sortBy: appliedFilters.sortConfig.key,
        sortOrder: appliedFilters.sortConfig.direction,
      };

      if (appliedFilters.searchTerm) {
        params.search = appliedFilters.searchTerm;
      }
      if (appliedFilters.selectedCategoryId !== "all") {
        params.category = appliedFilters.selectedCategoryId; // Pass category ID to backend
      }
      const response = await axios.get(`${API_BASE_URL}/products`, { params });

      const productsFromBackend = response.data.products;

      // Calculate frontend-specific properties for products (actualPrice, discountedPrice)
      const productsWithCalculatedPrices: Product[] = productsFromBackend.map(
        (p: any) => ({
          ...p,
          actualPrice: p.price, // Use 'price' from backend as the actual price
          discountedPrice: p.price * (1 - p.discount / 100), // Calculate discounted price
        })
      );

      // Apply client-side price range filter after fetching, if not handled by backend
      const finalFilteredProducts = productsWithCalculatedPrices.filter(
        (product) =>
          product.discountedPrice >= appliedFilters.priceRange.min &&
          product.discountedPrice <= appliedFilters.priceRange.max
      );

      setProducts(finalFilteredProducts);
      setTotalPages(response.data.totalPages);
      setCurrentPage(response.data.currentPage);
      setTotalProducts(response.data.total);
    } catch (err: any) {
      console.error("Error fetching products:", err);
      if (axios.isAxiosError(err) && err.response) {
        setError(
          `Failed to fetch products: ${
            err.response.data.message || err.response.statusText
          }`
        );
      } else {
        setError(
          "Failed to fetch products. Please check your network or server connection."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    limit,
    appliedFilters.searchTerm,
    appliedFilters.selectedCategoryId,
    appliedFilters.sortConfig.key,
    appliedFilters.sortConfig.direction,
    appliedFilters.priceRange.min,
    appliedFilters.priceRange.max,
  ]); // Removed fetchProducts from deps, as its own deps cover all triggering states

  // Effect to fetch categories once on component mount
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Effect to fetch products whenever appliedFilters or currentPage changes
  // This useEffect explicitly depends on the primitive values that trigger a fetch.
  useEffect(() => {
    console.log(">>> useEffect for products triggered <<<"); // Debug log
    fetchProducts();
  }, [
    currentPage,
    appliedFilters.searchTerm,
    appliedFilters.selectedCategoryId,
    appliedFilters.sortConfig.key,
    appliedFilters.sortConfig.direction,
    appliedFilters.priceRange.min,
    appliedFilters.priceRange.max,
    limit, // Include limit if it can change dynamically
    fetchProducts, // Keep fetchProducts here, but its dependencies are now explicit.
    // React's linter might recommend removing this if fetchProducts itself has all these.
    // However, for clarity and strictness, it's often included when the memoized function's definition itself depends on other states.
  ]);

  // --- Handlers for Interactions (update temporary states) ---
  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleTempSearch = (term: string) => {
    console.log("Temp search term updated:", term); // Debug log
    setTempSearchTerm(term);
  };

  const handleTempCategoryChange = (categoryId: string) => {
    console.log("Temp category ID updated:", categoryId); // Debug log
    setTempSelectedCategoryId(categoryId);
  };

  const handleTempSort = (key: string, direction: "asc" | "desc") => {
    console.log("Temp sort config updated:", { key, direction }); // Debug log
    setTempSortConfig({ key, direction });
  };

  const handleTempPriceRangeChange = (type: "min" | "max", value: string) => {
    const numValue = Number(value);
    console.log(`Temp price range ${type} updated:`, numValue); // Debug log
    setTempPriceRange((prev) => ({
      ...prev,
      [type]: numValue,
    }));
  };

  const handleApplyFilters = () => {
    const newFilters = {
      searchTerm: tempSearchTerm,
      selectedCategoryId: tempSelectedCategoryId,
      sortConfig: tempSortConfig,
      priceRange: tempPriceRange,
    };
    console.log("--- Applying Filters ---"); // Debug log
    console.log("New Applied Filters:", newFilters); // Debug log
    setAppliedFilters(newFilters);
    setCurrentPage(1); // Always reset to first page when new filters are applied
    setShowFilters(false); // Optionally close filters sidebar after applying
    console.log("-----------------------"); // Debug log
  };

  const handleClearFilters = () => {
    console.log("--- Clearing Filters ---"); // Debug log
    setTempSearchTerm("");
    setTempSelectedCategoryId("all");
    setTempSortConfig({ key: "name", direction: "asc" });
    setTempPriceRange({ min: 0, max: 2000 });
    setAppliedFilters({
      searchTerm: "",
      selectedCategoryId: "all",
      sortConfig: { key: "name", direction: "asc" },
      priceRange: { min: 0, max: 2000 },
    });
    setCurrentPage(1);
    setShowFilters(false);
    console.log("-----------------------"); // Debug log
  };

  // <--- MODIFIED handleAddToCart TO USE CONTEXT'S addToCart
  const handleAddToCart = useCallback(
    (product: Product, quantity: number) => {
      console.log(
        `Attempting to add ${quantity} of ${product.name} (ID: ${product._id}) to cart via context`
      );
      addToCart(product, quantity); // This is the crucial line that interacts with CartContext
      alert(`Added ${quantity} x ${product.name} to cart!`);
    },
    [addToCart]
  ); // Add addToCart to useCallback's dependency array
  // END OF MODIFICATION --- >

  // --- Loading and Error States for initial load ---
  if (loading && products.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen text-xl text-gray-700">
        <svg
          className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-700"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        Loading Products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-xl text-red-600 p-4 text-center">
        Error: {error}
        <button
          onClick={() => {
            setError(null);
            setLoading(true);
            // Re-applying current filters will trigger fetchProducts via useEffect
            setAppliedFilters({
              searchTerm: appliedFilters.searchTerm,
              selectedCategoryId: appliedFilters.selectedCategoryId,
              sortConfig: appliedFilters.sortConfig,
              priceRange: appliedFilters.priceRange,
            });
            fetchCategories(); // Still fetch categories if needed
          }}
          className="ml-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="  bg-white">
      {/* Header */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center  ">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Product</h2>
          <p className="text-gray-600 text-lg">
            Find the Prefect Product
          </p>
        </div>
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center px-4 py-2 border border-gray-300 rounded-md hover:bg-white-50 transition-colors"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </button>
              <p className="text-gray-600">
                Showing {products.length} of {totalProducts} products
              </p>
            </div>

            <div className="flex items-center space-x-4">
              {/* Sort */}
              <select
                // The value should reflect the currently selected temporary sort config
                value={`${tempSortConfig.key}-${tempSortConfig.direction}`}
                onChange={(e) => {
                  const [key, direction] = e.target.value.split("-");
                  handleTempSort(key, direction as "asc" | "desc"); // Call temp handler
                }}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="name-asc">Sort by Name (A-Z)</option>
                <option value="name-desc">Sort by Name (Z-A)</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
                <option value="reviews-desc">Most Reviewed</option>
              </select>

              {/* View Mode */}
              {/* <div className="flex border border-gray-300 rounded-md">
                <button
                  onClick={() => setViewMode("table")}
                  className={`p-2 ${
                    viewMode === "table"
                      ? "bg-orange-500 text-white"
                      : "text-gray-700 hover:bg-white-100"
                  } transition-colors`}
                  title="Table View"
                >
                  <Table className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${
                    viewMode === "grid"
                      ? "bg-orange-500 text-white"
                      : "text-gray-700 hover:bg-white-100"
                  } transition-colors`}
                  title="Grid View"
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${
                    viewMode === "list"
                      ? "bg-orange-500 text-white"
                      : "text-gray-700 hover:bg-white-100"
                  } transition-colors`}
                  title="List View"
                >
                  <List className="h-4 w-4" />
                </button>
              </div> */}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            {viewMode === "table" ? (
              <ProductTable
                products={products}
                categories={categories}
                searchTerm={appliedFilters.searchTerm} // Pass applied filter
                selectedCategoryId={appliedFilters.selectedCategoryId}
                sortConfig={appliedFilters.sortConfig}
                currentPage={currentPage}
                totalPages={totalPages}
                totalProducts={totalProducts}
                onSearch={handleTempSearch}
                onCategoryChange={handleTempCategoryChange}
                onSort={(key) => {
                  // This assumes ProductTable's onSort passes just the key,
                  // so we need to determine the direction here based on tempSortConfig
                  let direction: "asc" | "desc" = "asc";
                  if (tempSortConfig.key === key) {
                    direction =
                      tempSortConfig.direction === "asc" ? "desc" : "asc";
                  }
                  handleTempSort(key, direction);
                }}
                onPageChange={handlePageChange} // Pagination directly triggers API change
                onAddToCart={handleAddToCart}
                loading={loading}
              />
            ) : products.length > 0 ? (
              <div
                className={`grid gap-6 ${
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                    : "grid-cols-1"
                }`}
              >
                {products.map((product) => (
                  <ProductCard
                    key={product._id} // CRITICAL: This ensures React efficiently re-renders lists
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  No products found matching your criteria.
                </p>
                <button
                  onClick={handleClearFilters}
                  className="mt-4 px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination controls for grid/list view */}
            {viewMode !== "table" && products.length > 0 && totalPages > 1 && (
              <div className="flex justify-center items-center space-x-4 mt-8">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white-200 rounded-md hover:bg-white-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="text-lg font-medium text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white-200 rounded-md hover:bg-white-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
