import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Package, Home } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function OrderSuccess() {
  const navigate = useNavigate();
  const orderId = Math.random().toString(36).substring(2, 11).toUpperCase();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          {/* Thank You Message */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Thank You for Your Order!
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Your order has been successfully placed and is being processed.
          </p>

          {/* Order ID */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <p className="text-sm text-gray-600 mb-2">Order Number</p>
            <p className="text-2xl font-bold text-primary">{orderId}</p>
          </div>

          {/* Order Details */}
          <div className="border-t border-gray-200 pt-8 mb-8">
            <div className="flex items-start gap-4 text-left mb-6">
              <Package className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">What happens next?</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• You will receive an order confirmation email shortly</li>
                  <li>• We will prepare your items for shipment</li>
                  <li>• You will receive tracking information once shipped</li>
                  <li>• Estimated delivery: 3-5 business days</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => navigate('/')} size="lg" className="gap-2">
              <Home className="w-5 h-5" />
              Back to Home
            </Button>
            <Button onClick={() => navigate('/products')} variant="outline" size="lg">
              Continue Shopping
            </Button>
          </div>

          {/* Support */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Need help? <a href="/contact" className="text-primary hover:underline">Contact our support team</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
