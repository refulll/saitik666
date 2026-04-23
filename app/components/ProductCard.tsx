import { Star } from "lucide-react";

interface ProductCardProps {
  name: string;
  description: string;
  weight: string;
  price: number;
  oldPrice?: number | null;
  rating: number;
  image?: string;
}

export function ProductCard({ name, description, weight, price, oldPrice, rating, image }: ProductCardProps) {
  return (
    <div className="group flex gap-4 p-5 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100">
      {/* Картинка */}
      {image && (
        <div className="w-28 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://placehold.co/112x112?text=No+Image";
            }}
          />
        </div>
      )}
      
      {/* Контент */}
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-xl text-gray-900">{name}</h3>
          <div className="text-right">
            <span className="text-2xl font-bold text-orange-600">{price} ₽</span>
            {oldPrice && (
              <span className="text-sm text-gray-400 line-through ml-2">{oldPrice} ₽</span>
            )}
          </div>
        </div>
        
        <p className="text-gray-500 text-sm mt-2">{description}</p>
        
        <div className="flex justify-between items-center mt-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-gray-400 text-sm">{weight}</span>
        </div>
      </div>
    </div>
  );
}