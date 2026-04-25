import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import ProductTable from "../components/ProductTable";
import { Filter, Grid, Table } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import axios from "axios";

import banner from "../images/banner7.jpg";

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
  const [limit] = useState<number>(10);

  // Applied filters (actual filters used for API calls)
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  }>({ key: "name", direction: "asc" });
  const [priceRange, setPriceRange] = useState({ min: 0, max: 2000 });

  const [viewMode, setViewMode] = useState<"grid" | "table">("table");
  const [showFilters, setShowFilters] = useState(false);
  const { addToCart } = useCart();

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
          setSelectedCategoryId(matchingCategory._id);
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
        sortBy: sortConfig.key,
        sortOrder: sortConfig.direction,
      };

      if (searchTerm) {
        params.search = searchTerm;
      }

      if (selectedCategoryId !== "all") {
        params.category = selectedCategoryId;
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

      // Apply price range filter
      const finalFilteredProducts = productsWithCalculatedPrices.filter(
        (product) =>
          product.discountedPrice >= priceRange.min &&
          product.discountedPrice <= priceRange.max
      );

      setProducts(finalFilteredProducts);
      setTotalPages(response.data.totalPages);
      setCurrentPage(response.data.currentPage);
      setTotalProducts(response.data.total);
    } catch (err: any) {
      console.error("Error fetching products:", err);
      setError("Failed to fetch products. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    limit,
    searchTerm,
    selectedCategoryId,
    sortConfig.key,
    sortConfig.direction,
    priceRange.min,
    priceRange.max,
  ]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Handle search - updates immediately
  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
    setCurrentPage(1); // Reset to first page on search
  }, []);

  // Handle category change - updates immediately
  const handleCategoryChange = useCallback((categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setCurrentPage(1); // Reset to first page on category change
  }, []);

  // Handle sort - updates immediately
  const handleSort = useCallback((key: string) => {
    setSortConfig((prev) => {
      let direction: "asc" | "desc" = "asc";
      if (prev.key === key) {
        direction = prev.direction === "asc" ? "desc" : "asc";
      }
      return { key, direction };
    });
  }, []);

  // Handle price range filter
  const handleApplyPriceFilter = useCallback((min: number, max: number) => {
    setPriceRange({ min, max });
    setCurrentPage(1);
    setShowFilters(false);
  }, []);

  // Handle clear filters
  const handleClearFilters = useCallback(() => {
    setSearchTerm("");
    setSelectedCategoryId("all");
    setSortConfig({ key: "name", direction: "asc" });
    setPriceRange({ min: 0, max: 2000 });
    setCurrentPage(1);
    setShowFilters(false);
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, quantity: number) => {
      addToCart(product, quantity);
    },
    [addToCart]
  );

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
            fetchCategories();
            fetchProducts();
          }}
          className="ml-4 px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="top-100">
        <section
          className="relative h-[70vh] bg-gradient-to-r from-red-700/80 to-orange-600/80 text-white flex items-center justify-center text-center"
          style={{
            backgroundImage: `url(${banner})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Product Content */}
          <div className="relative z-10 max-w-4xl px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
              Explore Our Products
            </h1>
            <p className="text-xl text-gray-100 drop-shadow-md mb-4">
              Discover a dazzling range of fireworks crafted with care and
              precision at Ramesh Fireworks. From vibrant sparklers to grand
              aerial shells, our products are designed to make every celebration
              spectacular and safe.
            </p>
            
          </div>
        </section>  
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              <Filter className="h-4 w-4 mr-2" />
              {showFilters ? "Hide" : "Show"} Price Filter
            </button>
            <p className="text-gray-600">
              Showing {products.length} of {totalProducts} products
            </p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-md ${
                viewMode === "grid"
                  ? "bg-orange-100 text-orange-600"
                  : "bg-gray-100 text-gray-600"
              }`}
              title="Grid view"
            >
              <Grid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`p-2 rounded-md ${
                viewMode === "table"
                  ? "bg-orange-100 text-orange-600"
                  : "bg-gray-100 text-gray-600"
              }`}
              title="Table view"
            >
              <Table className="h-5 w-5" />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="mb-6 bg-white p-4 rounded-md shadow-md">
            <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Min"
                value={priceRange.min}
                onChange={(e) =>
                  setPriceRange((prev) => ({
                    ...prev,
                    min: Number(e.target.value),
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
              <span className="text-gray-500">-</span>
              <input
                type="text"
                placeholder="Max"
                value={priceRange.max}
                onChange={(e) =>
                  setPriceRange((prev) => ({
                    ...prev,
                    max: Number(e.target.value),
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
            <button
              onClick={() =>
                handleApplyPriceFilter(priceRange.min, priceRange.max)
              }
              className="mt-4 w-full px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
            >
              Apply Price Filter
            </button>
            <button
              onClick={handleClearFilters}
              className="mt-2 w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {viewMode === "table" ? (
          <ProductTable
            products={products}
            categories={categories}
            searchTerm={searchTerm}
            selectedCategoryId={selectedCategoryId}
            sortConfig={sortConfig}
            currentPage={currentPage}
            totalPages={totalPages}
            totalProducts={totalProducts}
            onSearch={handleSearch}
            onCategoryChange={handleCategoryChange}
            onSort={handleSort}
            onPageChange={setCurrentPage}
            onAddToCart={handleAddToCart}
          />
        ) : products.length > 0 ? (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product._id}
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
              className="mt-4 px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {viewMode !== "table" && products.length > 0 && totalPages > 1 && (
          <div className="flex justify-center items-center space-x-4 mt-8">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-orange-100 text-orange-600 rounded-md hover:bg-orange-200 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-orange-100 text-orange-600 rounded-md hover:bg-orange-200 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
