import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How do I choose the right paint color?',
      answer: 'Use our Color Visualizer tool to preview colors in different room settings. We recommend ordering sample sizes to test colors in your actual space under different lighting conditions.'
    },
    {
      question: 'How much paint do I need for my project?',
      answer: 'Use our Paint Calculator tool to determine the exact amount needed. Generally, one gallon covers 350-400 square feet. We recommend buying 10% extra for touch-ups.'
    },
    {
      question: 'What is the difference between paint finishes?',
      answer: 'Matte has no shine and hides imperfections. Eggshell has a slight sheen. Satin is more durable and washable. Semi-gloss is highly durable for trim and doors. Gloss is the most durable and reflective.'
    },
    {
      question: 'Do I need to use a primer?',
      answer: 'Primer is recommended when painting over dark colors, new drywall, or stained surfaces. It helps achieve better coverage and color accuracy.'
    },
    {
      question: 'How long does it take for paint to dry?',
      answer: 'Most paints are dry to touch within 1-2 hours. However, wait 4-6 hours before applying a second coat, and 24 hours before regular use.'
    },
    {
      question: 'Are your paints eco-friendly?',
      answer: 'Yes! Our paints are low-VOC and made with environmentally responsible ingredients. They are safe for indoor use and meet strict environmental standards.'
    },
    {
      question: 'Can I return unused paint?',
      answer: 'Yes, unopened paint cans can be returned within 30 days of purchase with original receipt. Custom-tinted colors cannot be returned.'
    },
    {
      question: 'Do you offer color matching services?',
      answer: 'Absolutely! Bring a sample to any of our locations, and we can match it precisely using our advanced color-matching technology.'
    },
    {
      question: 'How should I store leftover paint?',
      answer: 'Store paint in a cool, dry place away from extreme temperatures. Make sure the lid is tightly sealed. Label the can with the room and date for future reference.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, and Apple Pay for online orders.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600">Find answers to common questions about our paints and services</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 last:border-b-0">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full py-4 flex items-center justify-between text-left hover:text-primary transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="pb-4 text-gray-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl shadow-xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
          <p className="text-orange-50 mb-6">
            Our customer support team is here to help you with any additional questions.
          </p>
          <a href="/contact" className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
