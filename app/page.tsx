"use client";

import { useState, useEffect, useCallback } from "react";
import { ProductCard } from "./components/ProductCard";
import { Pagination } from "./components/Pagination";
import { Loader2 } from "lucide-react";

interface Product {
  id: number;
  name: string;
  description: string;
  weight: string;
  price: number;
  oldPrice: number | null;
  rating: number;
  category: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("Все");

  const categories = ["Все", "Новинки", "Пицца", "Паста", "Салаты", "Десерты", "Напитки"];

  const fetchProducts = useCallback(async (page: number, category: string) => {
    setLoading(true);
    try {
      const url = category === "Все" 
        ? `/api/products?page=${page}&pageSize=6`
        : `/api/products?page=${page}&pageSize=6&category=${encodeURIComponent(category)}`;
      const res = await fetch(url);
      const data = await res.json();
      setProducts(data.items || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error("Ошибка загрузки:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts(currentPage, activeCategory);
  }, [currentPage, activeCategory, fetchProducts]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        
<div className="text-center mb-12">
  <img 
    src="/logo.png" 
    alt="Логотип ресторана" 
    className="w-48 h-48 object-contain mx-auto mb-4"
  />
  <p className="text-gray-500 text-lg">Меню ресторана</p>
</div>
        
   
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setCurrentPage(1);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-orange-600 text-white shadow-md scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        
       
        {loading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
            
            {products.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                Нет блюд в этой категории
              </div>
            )}
            
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </main>
  );
}