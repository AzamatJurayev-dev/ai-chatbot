import React from 'react';
import { ExternalLink, Star } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  marketplace: string;
  rating: number;
  url: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const handleClick = () => {
    window.open(product.url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="bg-gray-850 border border-white/5 rounded-xl p-4 hover:border-indigo-500/30 hover:scale-105 transition-all cursor-pointer text-left group"
    >
      <div className="aspect-square bg-gray-800 rounded-lg mb-3 overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <ExternalLink className="size-6 opacity-0 group-hover:opacity-100 transition-opacity text-white" />
        </div>
      </div>
      
      <h4 className="text-sm mb-2 line-clamp-2">{product.name}</h4>
      
      <div className="flex items-center gap-1 mb-2">
        <Star className="size-3 fill-yellow-400 text-yellow-400" />
        <span className="text-xs text-gray-400">{product.rating.toFixed(1)}</span>
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-green-400">${product.price}</span>
        <span className="text-xs text-gray-500">{product.marketplace}</span>
      </div>
      
      <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
        <span>View on Store</span>
        <ExternalLink className="size-3" />
      </div>
    </button>
  );
}
