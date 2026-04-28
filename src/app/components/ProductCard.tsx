import { Plus } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-[#2a2a2a] rounded-xl overflow-hidden hover:bg-[#333] transition-all cursor-pointer group">
      <div className="aspect-square relative overflow-hidden bg-[#1a1a1a]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.stock < 10 && (
          <div className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded text-xs">
            Stock Bajo
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-white mb-1">{product.name}</h3>
        <p className="text-gray-400 text-sm mb-3">{product.category}</p>

        <div className="flex items-center justify-between">
          <span className="text-[#D32F2F] font-bold text-xl">${product.price.toFixed(2)}</span>

          <button
            onClick={() => onAddToCart(product)}
            className="bg-[#D32F2F] hover:bg-[#B71C1C] text-white w-10 h-10 rounded-lg flex items-center justify-center transition-all"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
