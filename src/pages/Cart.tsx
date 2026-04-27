import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/button';
import { useEffect } from 'react';

export default function Cart() {
  const { isAuthenticated } = useAuth();
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Start adding some paints to your cart!</p>
          <Button onClick={() => navigate('/products')} size="lg">
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  const handleCheckout = () => {
    navigate('/order-success');
    clearCart();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.paint.id} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex gap-6">
                  {/* Color Preview */}
                  <div 
                    className="w-24 h-24 rounded-lg flex-shrink-0 shadow-md"
                    style={{ backgroundColor: item.paint.color }}
                  />

                  {/* Item Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      {item.paint.name}
                    </h3>
                    <p className="text-gray-600 mb-2">{item.paint.colorName}</p>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm bg-gray-100 px-2 py-1 rounded">
                        {item.paint.finish}
                      </span>
                      <span className="text-sm text-gray-600">{item.paint.coverage}</span>
                    </div>
                    <p className="text-2xl font-bold text-primary">
                      ${item.paint.price}
                      <span className="text-sm text-gray-600 font-normal ml-2">per gallon</span>
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeFromCart(item.paint.id)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.paint.id, item.quantity - 1)}
                        className="w-8 h-8 border border-gray-300 rounded-md hover:bg-gray-50 flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-lg font-semibold w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.paint.id, item.quantity + 1)}
                        className="w-8 h-8 border border-gray-300 rounded-md hover:bg-gray-50 flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-lg font-bold text-gray-900">
                      ${(item.paint.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-xl p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">
                    {cartTotal > 75 ? 'FREE' : '$9.99'}
                  </span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (estimated)</span>
                  <span className="font-semibold">${(cartTotal * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-primary">
                    ${(cartTotal + (cartTotal > 75 ? 0 : 9.99) + cartTotal * 0.08).toFixed(2)}
                  </span>
                </div>
              </div>

              {cartTotal < 75 && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-6">
                  <p className="text-sm text-orange-800">
                    Add ${(75 - cartTotal).toFixed(2)} more for free shipping!
                  </p>
                </div>
              )}

              <Button onClick={handleCheckout} className="w-full" size="lg">
                Proceed to Checkout
              </Button>

              <button
                onClick={() => navigate('/products')}
                className="w-full mt-3 text-primary hover:underline"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
