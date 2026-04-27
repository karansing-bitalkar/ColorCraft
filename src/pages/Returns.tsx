import { RotateCcw, CheckCircle, XCircle } from 'lucide-react';

export default function Returns() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">Returns & Refunds</h1>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <RotateCcw className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Return Policy</h2>
          </div>

          <p className="text-gray-700 mb-6">
            We want you to be completely satisfied with your purchase. If you are not happy with your ColorCraft paint, you may return it within 30 days of purchase.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Returnable Items</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Unopened paint cans in original packaging</li>
                  <li>• Defective or damaged products</li>
                  <li>• Wrong items shipped</li>
                  <li>• Paint tools and accessories in original packaging</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Non-Returnable Items</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Opened or used paint cans</li>
                  <li>• Custom-tinted colors</li>
                  <li>• Clearance or sale items marked as final sale</li>
                  <li>• Products purchased more than 30 days ago</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Return</h2>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Contact Us</h3>
                <p className="text-gray-700">Email support@colorcraft.com or call (555) 123-4567 to initiate your return</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Receive Authorization</h3>
                <p className="text-gray-700">You will receive a Return Authorization Number and shipping instructions</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Ship Your Return</h3>
                <p className="text-gray-700">Package items securely and ship to the provided address with tracking</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Receive Refund</h3>
                <p className="text-gray-700">Refunds are processed within 5-7 business days after we receive your return</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Refund Information</h2>
          
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Refunds are issued to the original payment method</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Shipping costs are non-refundable unless the return is due to our error</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>You are responsible for return shipping costs unless the product is defective</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Refunds may take 5-10 business days to appear on your statement</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Exchanges</h2>
          
          <p className="text-gray-700 mb-4">
            If you received a defective or damaged item, we will gladly exchange it for a new one. Please contact our customer service team to arrange an exchange.
          </p>
          
          <p className="text-gray-700">
            For color exchanges, we recommend using our Color Visualizer tool and ordering sample sizes before purchasing full gallons to ensure satisfaction.
          </p>
        </div>
      </div>
    </div>
  );
}
