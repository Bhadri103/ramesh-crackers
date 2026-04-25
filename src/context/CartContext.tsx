// src/context/CartContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";

// Add this log to confirm the file is loaded AND executed correctly
console.log("CartContext.tsx file loaded!");

// Define the type for a cart item
export interface CartItem {
  _id: string;
  name: string;
  image: string;
  price: number; // This would be the discountedPrice (product.discountedPrice)
  quantity: number;
}

// Define the Product interface
// Recommended: Move this to a shared types file like src/types/product.ts
export interface Product {
  _id: string;
  name: string;
  image: string;
  content: string;
  price: number; // Original price from backend
  discount: number; // Discount percentage from backend
  category: { _id: string; name: string; slug: string };
  actualPrice: number; // Frontend calculated properties
  discountedPrice: number; // Frontend calculated properties, important for cart
  description: string;
  rating: number;
  reviews?: number;
  features?: string[];
}

// Define the type for the CartContext value
interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  // Initialize cart from localStorage if available
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const storedCart = localStorage.getItem("cartItems");
      // Debugging log: Initializing cart
      console.log("CartContext: Initializing cart from localStorage:", storedCart ? JSON.parse(storedCart) : []);
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("CartContext: Failed to parse cart items from localStorage", error);
      return [];
    }
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    // This effect runs on mount and whenever cartItems changes
    try {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
      // Debugging log: Saving cart
      console.log("CartContext: Saved cart to localStorage:", cartItems);
    } catch (error) {
      console.error("CartContext: Failed to save cart items to localStorage", error);
    }
  }, [cartItems]); // Dependency array: ensures effect runs when cartItems changes

  const addToCart = (product: Product, quantity: number) => {
    // Debugging log: Attempting to add product
    console.log("CartContext: Attempting to add product:", product.name, "Quantity:", quantity, "Product details:", product);

    // Basic validation
    if (!product || !product._id || quantity <= 0) {
        console.error("CartContext: Invalid product or quantity provided to addToCart", { product, quantity });
        return; // Exit if input is invalid
    }

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item._id === product._id);

      let newCart: CartItem[]; // Explicitly type newCart for clarity

      if (existingItem) {
        // If item already exists, update its quantity
        newCart = prevItems.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // If item does not exist, add it as a new item
        newCart = [
          ...prevItems,
          {
            _id: product._id,
            name: product.name,
            image: product.image,
            price: product.discountedPrice, // Use the calculated discounted price for the cart item
            quantity: quantity,
          },
        ];
      }
      // CRITICAL DEBUGGING LOG: Show the state array that's about to be returned and set
      console.log("CartContext: Returning newCart from setCartItems callback:", newCart);
      return newCart;
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item._id !== productId)
    );
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item._id === productId ? { ...item, quantity: quantity } : item
        )
        .filter((item) => item.quantity > 0) // Remove item if quantity becomes 0 or less
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  // The 'value' object provides these states and functions to any consuming component
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Custom hook simplifies consuming the context in other components
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}