import { Shield, Lock, Eye, UserCheck } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-10 h-10 text-primary" />
          <h1 className="text-5xl font-bold text-gray-900">Privacy Policy</h1>
        </div>
        
        <p className="text-gray-600 mb-8">Last updated: January 13, 2026</p>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <p className="text-gray-700 mb-6">
            At ColorCraft, we take your privacy seriously. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard your information when you visit our website or make a purchase.
          </p>

          <div className="flex items-center gap-3 mb-4">
            <UserCheck className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Personal Information</h3>
          <p className="text-gray-700 mb-4">
            When you make a purchase or create an account, we collect:
          </p>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Name and contact information (email, phone, address)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Billing and shipping addresses</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Payment information (processed securely by our payment providers)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Order history and preferences</span>
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Automatically Collected Information</h3>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>IP address and browser type</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Device information and operating system</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Pages visited and time spent on our site</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Cookies and similar tracking technologies</span>
            </li>
          </ul>

          <div className="flex items-center gap-3 mb-4 mt-8">
            <Eye className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-gray-900">How We Use Your Information</h2>
          </div>

          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Process and fulfill your orders</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Communicate with you about orders and customer service</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Send marketing communications (with your consent)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Improve our website and services</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Prevent fraud and enhance security</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Comply with legal obligations</span>
            </li>
          </ul>

          <div className="flex items-center gap-3 mb-4 mt-8">
            <Lock className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-gray-900">Data Security</h2>
          </div>

          <p className="text-gray-700 mb-4">
            We implement appropriate technical and organizational security measures to protect your personal information, including:
          </p>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>SSL encryption for data transmission</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Secure servers and databases</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Regular security audits</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Limited access to personal information</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Information Sharing</h2>
          <p className="text-gray-700 mb-4">
            We do not sell your personal information. We may share information with:
          </p>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Service providers (shipping, payment processing)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Legal authorities when required by law</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Business partners (with your consent)</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Your Rights</h2>
          <p className="text-gray-700 mb-4">You have the right to:</p>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Access your personal information</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Correct inaccurate information</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Request deletion of your information</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Opt-out of marketing communications</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Withdraw consent at any time</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Cookies</h2>
          <p className="text-gray-700 mb-6">
            We use cookies to enhance your experience, analyze site traffic, and personalize content. 
            You can control cookie preferences through your browser settings.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Children's Privacy</h2>
          <p className="text-gray-700 mb-6">
            Our services are not directed to children under 13. We do not knowingly collect personal 
            information from children under 13.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Changes to This Policy</h2>
          <p className="text-gray-700 mb-6">
            We may update this Privacy Policy from time to time. We will notify you of any changes 
            by posting the new policy on this page and updating the "Last updated" date.
          </p>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Contact Us</h3>
            <p className="text-gray-700 mb-2">
              If you have questions about this Privacy Policy, please contact us:
            </p>
            <p className="text-gray-900">
              <strong>Email:</strong> privacy@colorcraft.com<br />
              <strong>Phone:</strong> (555) 123-4567<br />
              <strong>Address:</strong> 123 Paint Street, New York, NY 10001
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
