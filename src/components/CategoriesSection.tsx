import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Star,
  Zap,
  Gift 
} from "lucide-react";
import logo from "../images/logo.png"; 
interface Category {
  _id: string;
  name: string;
  image?: string;  
}  
const categoryIcons: { [key: string]: React.ElementType } = {
  Sparklers: Sparkles,
  "Flower Pots": Star,
  "Ground Chakkars": Zap,
  "Gift Boxes": Gift,
  "Kids Special": Star, 
  "Multi Shots": Zap,  
  
};

const CategoriesSection: React.FC = () => { 
  const [categories, setCategories] = useState<Category[]>([]); 
  const [loading, setLoading] = useState<boolean>(true); 
  const [error, setError] = useState<string | null>(null); 
  const API_BASE_URL = "https://admin.rameshcrackers.in"; 
  useEffect(() => {
    const fetchCategories = async () => {
      try { 
        const response = await fetch(
          `${API_BASE_URL}/api/categories?active=true`
        ); 
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        } 
        const data: Category[] = await response.json();
        setCategories(data); 
      } catch (err: any) {
        setError(err.message);  
        console.error("Failed to fetch categories:", err);
      } finally {
        setLoading(false); 
      }
    };

    fetchCategories();  
  }, [API_BASE_URL]); 
 
  if (loading) {
    return (
      <section className="py-10 bg-white flex justify-center items-center min-h-[200px]">
        <p className="text-xl text-gray-700">Loading categories...</p>
      </section>
    );
  }
 
  if (error) {
    return (
      <section className="py-10 bg-white text-center min-h-[200px]">
        <p className="text-xl text-red-600">
          Error loading categories: {error}
        </p>
        <p className="text-gray-500">
          Please check your network connection or try again later.
        </p>
      </section>
    );
  }
 
  if (categories.length === 0) {
    return (
      <section className="py-10 bg-white text-center min-h-[200px]">
        <p className="text-xl text-gray-700">
          No categories found at the moment.
        </p>
        <p className="text-gray-500">N l be added soon!</p>
      </section>
    );
  }
 
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
             Categories
          </h2>
          <p className="text-gray-600 text-lg">
            Find the perfect fireworks for every celebration
          </p>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => {
            const IconComponent = categoryIcons[category.name] || Sparkles;
            const categoryLink = `/products/${category.name
              .toLowerCase()
              .replace(/\s+/g, "-")}`;

            return (
              <Link
                key={category._id}
                to={categoryLink}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:scale-105"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={
                      category.image ? `${API_BASE_URL}${category.image}` : logo
                    }
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-center text-gray-900 group-hover:text-orange-600 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection; 
