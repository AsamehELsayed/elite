import { Card } from "@/components/ui/card";
import { Product } from "@/pages/products";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export const ProductCard = ({ product, compact = false }: ProductCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const hasImages = product.images && product.images.length > 0;

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  if (compact) {
    return (
      <Card className="p-4 flex gap-4 hover:border-foreground transition-colors">
        <img
          src={hasImages ? product.images[0] : '/placeholder.svg'}
          alt={product.name}
          className="w-20 h-20 object-cover rounded"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{product.name}</h3>
          <p className="text-sm text-muted-foreground">{product.category}</p>
          <p className="font-bold mt-1">${product.price.toFixed(2)}</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden group hover:border-foreground transition-all hover:shadow-lg">
      <div className="relative aspect-square bg-muted overflow-hidden">
        <img
          src={hasImages ? product.images[currentImageIndex] : '/placeholder.svg'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {hasImages && product.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ←
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              →
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {product.images.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx === currentImageIndex ? "bg-foreground" : "bg-foreground/30"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
          {product.category}
        </p>
        <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.name}</h3>
        {product.description && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {product.description}
          </p>
        )}
        <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
      </div>
    </Card>
  );
};

