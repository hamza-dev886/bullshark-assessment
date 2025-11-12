import { Star } from "lucide-react";

interface ItemCardProps {
  item: {
    id: number;
    name: string;
    category: string;
    price: number;
    rating: number;
  };
  isFavorite: boolean;
  onToggleFavorite: (itemId: number) => void;
}

export default function ItemCard({ item, isFavorite, onToggleFavorite }: ItemCardProps) {
  return (
    <div className="border border-neutral-200 bg-white text-gray-900 rounded-lg p-5 hover:border-neutral-400 hover:shadow-lg transition-all relative">
      <button
        onClick={() => onToggleFavorite(item.id)}
        className="absolute top-3 right-3 hover:scale-110 transition-transform"
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        <Star 
          className={`w-6 h-6 ${isFavorite ? "fill-yellow-500 text-yellow-500" : "text-gray-400"}`}
        />
      </button>
      
      <h2 className="font-semibold text-xl mb-2 text-neutral-800 pr-8">{item.name}</h2>
      <span className="inline-block text-sm text-neutral-700 bg-neutral-100 px-3 py-1 rounded-full mb-3">{item.category}</span>
      <p className="text-3xl font-extrabold text-neutral-600 mb-3">${item.price}</p>
      <div className="flex items-center gap-1">
        <span className="text-yellow-500 text-lg">★</span>
        <span className="font-semibold text-lg text-gray-800">{item.rating}</span>
        <span className="text-gray-500 text-sm">/ 5</span>
      </div>
    </div>
  );
}
