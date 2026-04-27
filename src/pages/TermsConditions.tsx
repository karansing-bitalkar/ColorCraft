import { FileText, Scale, AlertCircle } from 'lucide-react';

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <FileText className="w-10 h-10 text-primary" />
          <h1 className="text-5xl font-bold text-gray-900">Terms & Conditions</h1>
        </div>
        
        <p className="text-gray-600 mb-8">Last updated: January 13, 2026</p>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <p className="text-gray-700 mb-6">
            Please read these Terms and Conditions carefully before using the ColorCraft website 
            or purchasing our products. By accessing or using our services, you agree to be bound by these terms.
          </p>

          <div className="flex items-center gap-3 mb-4">
            <Scale className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-gray-900">1. Acceptance of Terms</h2>
          </div>

          <p className="text-gray-700 mb-6">
            By accessing and using this website, you accept and agree to be bound by the terms and 
            provision of this agreement. If you do not agree to these terms, you should not use this website.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Product Information</h2>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>We strive to display product colors as accurately as possible, but actual colors may vary</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Product specifications are subject to change without notice</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>We reserve the right to limit quantities or discontinue products</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Pricing and Payment</h2>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>All prices are in USD and subject to change without notice</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Prices do not include applicable taxes or shipping fees</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Payment must be received before order processing</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>We accept major credit cards and other payment methods as listed</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Orders and Fulfillment</h2>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Order confirmation does not guarantee product availability</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>We reserve the right to refuse or cancel any order</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Shipping times are estimates and not guaranteed</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Risk of loss passes to you upon delivery to the carrier</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Returns and Refunds</h2>
          <p className="text-gray-700 mb-4">
            Please refer to our <a href="/returns" className="text-primary hover:underline">Returns Policy</a> for 
            detailed information about returns, exchanges, and refunds.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Product Use and Safety</h2>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Always read and follow product labels and safety instructions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Use appropriate safety equipment when applying paint</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Store products safely away from children and pets</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Dispose of paint and materials according to local regulations</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Intellectual Property</h2>
          <p className="text-gray-700 mb-6">
            All content on this website, including text, graphics, logos, images, and software, is the 
            property of ColorCraft and protected by copyright and trademark laws. You may not reproduce, 
            distribute, or create derivative works without our express written permission.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">8. User Accounts</h2>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>You are responsible for maintaining account security</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>You must provide accurate and complete information</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>You are responsible for all activities under your account</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>We reserve the right to terminate accounts for violations</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Limitation of Liability</h2>
          <p className="text-gray-700 mb-6">
            To the fullest extent permitted by law, ColorCraft shall not be liable for any indirect, 
            incidental, special, consequential, or punitive damages, or any loss of profits or revenues.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Warranty Disclaimer</h2>
          <p className="text-gray-700 mb-6">
            Products are provided "as is" without warranty of any kind. We disclaim all warranties, 
            express or implied, including warranties of merchantability and fitness for a particular purpose.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Governing Law</h2>
          <p className="text-gray-700 mb-6">
            These terms shall be governed by and construed in accordance with the laws of the State of 
            New York, without regard to its conflict of law provisions.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Changes to Terms</h2>
          <p className="text-gray-700 mb-6">
            We reserve the right to modify these terms at any time. Changes will be effective immediately 
            upon posting. Your continued use of the website constitutes acceptance of modified terms.
          </p>

          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Important Notice</h3>
                <p className="text-gray-700">
                  By using this website, you acknowledge that you have read, understood, and agree to be 
                  bound by these Terms and Conditions and our Privacy Policy.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-2">Questions?</h3>
            <p className="text-gray-700">
              If you have any questions about these Terms and Conditions, please contact us at 
              <a href="mailto:legal@colorcraft.com" className="text-primary hover:underline ml-1">
                legal@colorcraft.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
