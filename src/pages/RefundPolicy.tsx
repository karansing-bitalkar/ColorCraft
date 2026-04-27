import { DollarSign, RotateCcw, CheckCircle, XCircle } from 'lucide-react';

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <DollarSign className="w-10 h-10 text-primary" />
          <h1 className="text-5xl font-bold text-gray-900">Refund Policy</h1>
        </div>
        
        <p className="text-gray-600 mb-8">Last updated: January 13, 2026</p>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <p className="text-gray-700 mb-6">
            At ColorCraft, customer satisfaction is our priority. This Refund Policy outlines the 
            conditions under which refunds are issued for product purchases.
          </p>

          <div className="flex items-center gap-3 mb-4">
            <RotateCcw className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-gray-900">Refund Eligibility</h2>
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">30-Day Refund Window</h3>
          <p className="text-gray-700 mb-6">
            You may request a refund within 30 days of purchase for eligible products. Refunds are 
            processed to the original payment method within 5-7 business days after we receive and 
            inspect the returned item.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Refundable Conditions</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Unopened paint cans in original, undamaged packaging</li>
                  <li>• Defective products with proof of defect</li>
                  <li>• Items damaged during shipping (must be reported within 48 hours)</li>
                  <li>• Wrong items shipped (our error)</li>
                  <li>• Paint tools and accessories in original, unused condition</li>
                  <li>• Products within 30 days of purchase date</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Non-Refundable Items</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Opened or partially used paint containers</li>
                  <li>• Custom-tinted or custom-mixed colors</li>
                  <li>• Clearance or final sale items (marked as such)</li>
                  <li>• Products purchased more than 30 days ago</li>
                  <li>• Items without proof of purchase</li>
                  <li>• Damaged items due to misuse or improper storage</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Refund Process</h2>

          <div className="space-y-4 mb-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Contact Customer Service</h3>
                <p className="text-gray-700">
                  Email support@colorcraft.com or call (555) 123-4567 with your order number and reason for return
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Receive Authorization</h3>
                <p className="text-gray-700">
                  We will provide a Return Authorization (RA) number and return shipping instructions
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Ship the Return</h3>
                <p className="text-gray-700">
                  Package items securely with RA number visible, ship with tracking to the provided address
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Inspection and Refund</h3>
                <p className="text-gray-700">
                  We inspect the return within 3 business days and process your refund if approved
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Refund Methods</h2>

          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Original Payment Method:</strong> Refunds are issued to the payment method used for purchase</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Processing Time:</strong> 5-7 business days after approval</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Bank Processing:</strong> Additional 5-10 business days for refund to appear in your account</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Store Credit Option:</strong> Immediate store credit available upon request</span>
              </li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Shipping Costs</h2>

          <ul className="space-y-3 text-gray-700 mb-8">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Original shipping charges are non-refundable (unless our error)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Customer pays return shipping costs (unless defective or our error)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>We recommend insured shipping with tracking for returns</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>ColorCraft is not responsible for items lost in return transit</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Partial Refunds</h2>

          <p className="text-gray-700 mb-4">Partial refunds may be granted for:</p>
          <ul className="space-y-2 text-gray-700 mb-8">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Items with obvious signs of use</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Items not in original packaging</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Items damaged after delivery (not shipping damage)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Incomplete returns (missing parts or accessories)</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Exchanges</h2>

          <p className="text-gray-700 mb-6">
            We offer exchanges for defective or damaged items. Contact customer service to arrange an 
            exchange. Exchanges are processed faster than refunds - typically within 3-5 business days 
            after receiving the return.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Color Satisfaction Guarantee</h2>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-8">
            <p className="text-gray-700 mb-3">
              While we cannot accept returns on opened custom-tinted paints, we want you to love your 
              color choice. We recommend:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>• Ordering sample sizes before purchasing full gallons</li>
              <li>• Using our Color Visualizer tool to preview colors</li>
              <li>• Testing colors in your actual space under different lighting</li>
              <li>• Consulting with our color experts before ordering</li>
            </ul>
          </div>

          <div className="bg-white border-2 border-primary rounded-xl p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Need Help?</h3>
            <p className="text-gray-700 mb-3">
              Our customer service team is here to assist with returns and refunds.
            </p>
            <p className="text-gray-900">
              <strong>Email:</strong> support@colorcraft.com<br />
              <strong>Phone:</strong> (555) 123-4567<br />
              <strong>Hours:</strong> Monday-Friday, 9AM-6PM EST
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
