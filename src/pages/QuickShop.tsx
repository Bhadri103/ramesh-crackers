import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useParams } from "react-router-dom";
import ProductTable from "../components/QuickShopTable"; // Assuming this component exists
import ProductCard from "../components/ProductCard"; // Assuming this component exists
import axios from "axios";
import { useCart } from "../context/CartContext";

import banner from "../images/banner3.jpg";

// Interfaces from the original code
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
  description: string;
  rating: number;
}

const API_BASE_URL = "https://admin.rameshcrackers.in/api";

const ProductsPage: React.FC = () => {
  const { category: urlCategorySlug } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalProducts, setTotalProducts] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const [tempSearchTerm, setTempSearchTerm] = useState<string>("");
  const [tempSelectedCategoryId, setTempSelectedCategoryId] =
    useState<string>("all");
  const [tempSortConfig, setTempSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  }>({ key: "name", direction: "asc" });
  const [tempPriceRange, setTempPriceRange] = useState({ min: 0, max: 2000 });

  const [appliedFilters, setAppliedFilters] = useState({
    searchTerm: "",
    selectedCategoryId: "all",
    sortConfig: { key: "name", direction: "asc" },
    priceRange: { min: 0, max: 2000 },
  });

  const [viewMode, setViewMode] = useState<"grid" | "list" | "table">("table");
  const [showFilters, setShowFilters] = useState(false);
  const { addToCart, cartItems } = useCart();

  // --- NEW STATE FOR QUANTITIES AND POPUP ---
  const [quantities, setQuantities] = useState<{ [id: string]: number }>({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  // --- NEW HANDLER FOR QUANTITY CHANGES ---
  const handleQuantityChange = useCallback(
    (productId: string, quantity: number) => {
      setQuantities((prevQuantities) => ({
        ...prevQuantities,
        [productId]: quantity > 0 ? quantity : 0, // Ensure quantity is not negative
      }));
    },
    []
  );

  // --- NEW USEMEMO FOR CALCULATING TOTALS ---
  const { totalProductsSelected, totalPriceSelected } = useMemo(() => {
    let totalItems = 0;
    let totalPrice = 0;

    // Iterate through the products on the current page
    products.forEach((product) => {
      const quantity = quantities[product._id] || 0;
      if (quantity > 0) {
        totalItems += quantity;
        totalPrice += (product.discountedPrice || product.price) * quantity;
      }
    });

    return {
      totalProductsSelected: totalItems,
      totalPriceSelected: totalPrice,
    };
  }, [quantities, products]);

  const getCategoryName = (categoryId: string) => {
    if (categoryId === "all") return "All Products";
    const cat = categories.find((c) => c._id === categoryId);
    return cat ? cat.name : "Unknown Category";
  };

  const fetchCategories = useCallback(async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/categories?active=true`
      );
      setCategories(response.data);
      if (urlCategorySlug && response.data.length > 0) {
        const matchingCategory = response.data.find(
          (cat: Category) => cat.slug === urlCategorySlug
        );
        if (matchingCategory) {
          setTempSelectedCategoryId(matchingCategory._id);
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

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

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
        params.category = appliedFilters.selectedCategoryId;
      }
      const response = await axios.get(`${API_BASE_URL}/products`, { params });

      const productsFromBackend = response.data.products;
      const productsWithCalculatedPrices: Product[] = productsFromBackend.map(
        (p: any) => ({
          ...p,
          actualPrice: p.price,
          discountedPrice: p.price * (1 - p.discount / 100),
        })
      );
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
  ]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts();
  }, [
    currentPage,
    appliedFilters.searchTerm,
    appliedFilters.selectedCategoryId,
    appliedFilters.sortConfig.key,
    appliedFilters.sortConfig.direction,
    appliedFilters.priceRange.min,
    appliedFilters.priceRange.max,
    limit,
    fetchProducts,
  ]);

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleTempSearch = (term: string) => {
    setTempSearchTerm(term);
  };

  const handleTempCategoryChange = (categoryId: string) => {
    setTempSelectedCategoryId(categoryId);
  };

  const handleTempSort = (key: string, direction: "asc" | "desc") => {
    setTempSortConfig({ key, direction });
  };

  const handleTempPriceRangeChange = (type: "min" | "max", value: string) => {
    const numValue = Number(value);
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
    setAppliedFilters(newFilters);
    setCurrentPage(1);
    setShowFilters(false);
  };

  const handleClearFilters = () => {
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
  };

  // --- UPDATED ADD TO CART HANDLER ---
  const handleAddToCart = useCallback(
    (product: Product, quantity: number) => {
      // This is now used to update the local quantity state
      handleQuantityChange(product._id, quantity);
    },
    [handleQuantityChange]
  );

  // --- NEW CHECKOUT HANDLER ---
  const handleCheckout = useCallback(() => {
    let itemsAddedCount = 0;
    Object.entries(quantities).forEach(([productId, quantity]) => {
      if (quantity > 0) {
        const productToAdd = products.find((p) => p._id === productId);
        if (productToAdd) {
          addToCart(productToAdd, quantity);
          itemsAddedCount++;
        }
      }
    });

    if (itemsAddedCount > 0) {
      setPopupMessage(`${itemsAddedCount} unique products added to your cart!`);
      setShowPopup(true);
      // Clear quantities after adding to cart
      setQuantities({});
    } else {
      setPopupMessage("No products selected to add to cart.");
      setShowPopup(true);
    }
  }, [quantities, products, addToCart]);

  // --- POPUP HANDLER ---
  const closePopup = () => {
    setShowPopup(false);
    setPopupMessage("");
  };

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
            setAppliedFilters({
              searchTerm: appliedFilters.searchTerm,
              selectedCategoryId: appliedFilters.selectedCategoryId,
              sortConfig: appliedFilters.sortConfig,
              priceRange: appliedFilters.priceRange,
            });
            fetchCategories();
          }}
          className="ml-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* 🔥 Always Visible Banner */}
      <div className="top-100">
        <section
          className="relative h-[70vh] bg-gradient-to-r from-orange-600/80 to-red-600/80 text-white flex items-center justify-center text-center"
          style={{
            backgroundImage: `url(${banner})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 max-w-4xl px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
              Quick Shop
            </h1>
            <p className="text-xl text-gray-100 drop-shadow-md">
              Easily browse and add your favorite fireworks to your cart in one
              quick view — designed for convenience and speed!
            </p>
          </div>
        </section>
      </div>

      {/* 🔽 Below Banner Content */}
      {loading && products.length === 0 ? (
        <div className="flex justify-center items-center h-[50vh] text-xl text-gray-700">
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
      ) : error ? (
        <div className="flex flex-col justify-center items-center h-[50vh] text-xl text-red-600 p-4 text-center">
          <p>Error: {error}</p>
          <button
            onClick={() => {
              setError(null);
              setLoading(true);
              fetchCategories();
            }}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          {/* 🔽 Sticky Cart Summary */}
          <div className="sticky top-0 z-10 bg-white shadow-md rounded-b-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-8 text-gray-800 font-semibold text-lg">
                <span className="flex items-center">
                  <span className="text-sm font-normal text-gray-500">
                    Total Products:
                  </span>
                  <span className="ml-2">{totalProductsSelected}</span>
                </span>
                <span className="flex items-center">
                  <span className="text-sm font-normal text-gray-500">
                    Total Price:
                  </span>
                  <span className="ml-2 font-bold text-orange-600">
                    ₹{totalPriceSelected.toFixed(2)}
                  </span>
                </span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={totalProductsSelected === 0}
                className="px-6 py-3 bg-green-500 text-white font-bold rounded-lg shadow-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Checkout
              </button>
            </div>
          </div>

          {/* 🔽 Main Products Section */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                {viewMode === "table" ? (
                  <ProductTable
                    products={products}
                    categories={categories}
                    searchTerm={appliedFilters.searchTerm}
                    selectedCategoryId={appliedFilters.selectedCategoryId}
                    sortConfig={appliedFilters.sortConfig}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalProducts={totalProducts}
                    onSearch={handleTempSearch}
                    onCategoryChange={handleTempCategoryChange}
                    onSort={(key) => {
                      let direction: "asc" | "desc" = "asc";
                      if (tempSortConfig.key === key) {
                        direction =
                          tempSortConfig.direction === "asc" ? "desc" : "asc";
                      }
                      handleTempSort(key, direction);
                    }}
                    onPageChange={handlePageChange}
                    onAddToCart={handleAddToCart}
                    onQuantityChange={handleQuantityChange}
                    quantities={quantities}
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
                        key={product._id}
                        product={product}
                        onAddToCart={handleAddToCart}
                        onQuantityChange={handleQuantityChange}
                        quantity={quantities[product._id] || 0}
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
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductsPage;
