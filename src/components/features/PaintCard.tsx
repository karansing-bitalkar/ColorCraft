import { useState } from 'react';
import { ShoppingCart, Heart, Eye, Lock } from 'lucide-react';
import { Paint } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../hooks/use-toast';

interface PaintCardProps {
  paint: Paint;
}

export default function PaintCard({ paint }: PaintCardProps) {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please login to add items to your cart",
        variant: "destructive"
      });
      navigate('/login');
      return;
    }
    addToCart(paint);
    toast({
      title: "Added to Cart",
      description: `${paint.name} has been added to your cart`
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please login to add items to your wishlist",
        variant: "destructive"
      });
      navigate('/login');
      return;
    }
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist",
      description: isWishlisted 
        ? `${paint.name} removed from wishlist` 
        : `${paint.name} added to wishlist`
    });
  };

  const handleViewDetails = () => {
    navigate(`/product/${paint.id}`);
  };

  return (
    <div 
      onClick={handleViewDetails}
      className="bg-white rounded-xl shadow-md hover-lift overflow-hidden cursor-pointer group"
    >
      {/* Color Preview */}
      <div className="relative h-48 flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{ backgroundColor: paint.color }}
        />
        <div 
          className="w-32 h-32 rounded-full shadow-xl group-hover:scale-110 transition-transform duration-300"
          style={{ backgroundColor: paint.color }}
        />
        {!paint.inStock && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
            Out of Stock
          </div>
        )}
        <button
          onClick={handleWishlist}
          className={`absolute top-2 left-2 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">{paint.name}</h3>
            <p className="text-sm text-gray-500">{paint.colorName}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-primary">${paint.price}</p>
            <p className="text-xs text-gray-500">per gallon</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs bg-gray-100 px-2 py-1 rounded">{paint.finish}</span>
          <span className="text-xs bg-gray-100 px-2 py-1 rounded capitalize">{paint.category}</span>
        </div>

        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${i < Math.floor(paint.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
          <span className="text-xs text-gray-500 ml-1">({paint.reviews})</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            onClick={handleAddToCart}
            disabled={!paint.inStock}
            className="flex-1"
            size="sm"
          >
            {!isAuthenticated ? (
              <>
                <Lock className="w-4 h-4 mr-2" />
                Login to Buy
              </>
            ) : !paint.inStock ? (
              'Out of Stock'
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </>
            )}
          </Button>
          <Button
            onClick={handleViewDetails}
            variant="outline"
            size="sm"
          >
            <Eye className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
