import { Truck, Package, Clock, MapPin } from 'lucide-react';

export default function Shipping() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">Shipping Information</h1>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Truck className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Shipping Options</h2>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Standard Shipping</h3>
              <p className="text-gray-700 mb-2">Delivery in 5-7 business days</p>
              <p className="text-primary font-bold text-2xl">$9.99</p>
              <p className="text-sm text-gray-600 mt-2">Free on orders over $75</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Express Shipping</h3>
              <p className="text-gray-700 mb-2">Delivery in 2-3 business days</p>
              <p className="text-primary font-bold text-2xl">$19.99</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Overnight Shipping</h3>
              <p className="text-gray-700 mb-2">Next business day delivery</p>
              <p className="text-primary font-bold text-2xl">$34.99</p>
              <p className="text-sm text-gray-600 mt-2">Order by 2 PM EST for next-day delivery</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Package className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Order Processing</h2>
          </div>

          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Orders are processed within 1-2 business days</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>You will receive a confirmation email once your order is placed</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Tracking information will be sent via email when your order ships</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Orders placed on weekends or holidays will be processed the next business day</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Shipping Locations</h2>
          </div>

          <p className="text-gray-700 mb-4">
            We currently ship to all 50 US states, including Alaska and Hawaii. International shipping is not available at this time.
          </p>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mt-4">
            <p className="text-sm text-orange-800">
              <strong>Note:</strong> Some remote locations may experience extended delivery times. Additional shipping charges may apply for Alaska and Hawaii.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Delivery Times</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Shipping Method</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Estimated Delivery</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 text-gray-700">Standard Shipping</td>
                  <td className="px-4 py-3 text-gray-700">5-7 business days</td>
                  <td className="px-4 py-3 text-gray-700">$9.99 (Free over $75)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-700">Express Shipping</td>
                  <td className="px-4 py-3 text-gray-700">2-3 business days</td>
                  <td className="px-4 py-3 text-gray-700">$19.99</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-700">Overnight Shipping</td>
                  <td className="px-4 py-3 text-gray-700">Next business day</td>
                  <td className="px-4 py-3 text-gray-700">$34.99</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
