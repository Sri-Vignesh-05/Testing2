import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';
import { toast } from 'sonner';
import axios from 'axios';

// Use Vite env var if set, otherwise default to localhost backend
const API_BASE = (import.meta as any).env?.VITE_API_BASE || 'http://localhost:4000';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

const ProductCard = ({ id, name, price, image, category }: ProductCardProps) => {
  const { cart, addToCart, updateQuantity } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  
  const cartItem = cart.find((item) => item.id === id);
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart({ id, name, price, image, category });
    // Send cat product details to backend to store in MongoDB
    if (category === 'cats') {
      axios.post(`${API_BASE}/api/products/cats`, { id, name, price, image, category }).catch((err) => {
        // non-blocking: log and show toast if desired
        console.error('Failed to send cat product to backend', err);
      });
    }
    toast.success(`${name} added to cart!`);
    setTimeout(() => setIsAdding(false), 300);
  };

  const handleIncrement = () => {
    updateQuantity(id, quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(id, quantity - 1);
    } else {
      updateQuantity(id, 0);
    }
  };

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 animate-fade-in h-full flex flex-col">
      <div className="relative overflow-hidden bg-muted aspect-square">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-base mb-2 line-clamp-2 flex-1">{name}</h3>
        <p className="text-xl font-bold text-primary mb-3">₹{price.toFixed(2)}</p>
        
        {quantity === 0 ? (
          <Button
            onClick={handleAddToCart}
            className="w-full"
            disabled={isAdding}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        ) : (
          <div className="flex items-center justify-between gap-2 border rounded-md p-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={handleDecrement}
              className="h-8 w-8"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="font-semibold min-w-[2rem] text-center">{quantity}</span>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleIncrement}
              className="h-8 w-8"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductCard;
