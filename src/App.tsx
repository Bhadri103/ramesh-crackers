import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header"; // Ensure this path is correct
import Footer from "./components/Footer"; // Ensure this path is correct
import HomePage from "./pages/HomePage"; // Ensure this path is correct
import AboutPage from "./pages/AboutPage"; // Ensure this path is correct
import ProductsPage from "./pages/ProductsPage"; // Ensure this path is correct
import SafetyTipsPage from "./pages/SafetyTipsPage"; // Ensure this path is correct
import ContactPage from "./pages/ContactPage"; // Ensure this path is correct
import ProductDetailPage from "./pages/ProductDetailPage"; // Ensure this path is correct
import QuickShop from "./pages/QuickShop"; // Ensure this path is correct
import TermsAndConditionsPage from "./pages/TermsAndConditionsPage"; // Ensure this path is correct
import ScrollToTop from "./components/ScrollToTop"; // Ensure this path is correct
import { CartProvider } from "./context/CartContext"; // Correctly import CartProvider
import CartPage from "./pages/CartPage"; // Assuming src/pages/CartPage.tsx exists and is correctly imported
import { ToastContainer } from "react-toastify"; // Import ToastContainer
import "react-toastify/dist/ReactToastify.css"; // Import toastify CSS
function App() {
  return (
    <Router>
      <ScrollToTop /> {/* Place ScrollToTop directly inside Router */}
      <CartProvider>
        {" "}
        {/* Wrap your entire app with CartProvider so all components have access to cart context */}
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/quickshop" element={<QuickShop />} />
              <Route path="/products/:category" element={<ProductsPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/safety-tips" element={<SafetyTipsPage />} />
              <Route
                path="/privacy-policy"
                element={<TermsAndConditionsPage />}
              />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/cart" element={<CartPage />} />{" "}
              {/* Route for the cart page */}
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </Router>
  );
}

export default App;
