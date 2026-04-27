import { Home, Palette, Lightbulb, CheckCircle } from 'lucide-react';

export default function InteriorPaintGuide() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">Interior Paint Guide</h1>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <img 
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&h=400&fit=crop" 
            alt="Interior room"
            className="w-full h-64 object-cover rounded-xl mb-8"
          />

          <div className="flex items-center gap-3 mb-6">
            <Home className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Choosing Interior Paint</h2>
          </div>

          <p className="text-gray-700 mb-6">
            Interior paint selection is crucial for creating the perfect atmosphere in your home. 
            This comprehensive guide will help you choose the right paint for every room.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mb-4">Paint Finishes for Interior Spaces</h3>
          
          <div className="space-y-4 mb-8">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Matte/Flat Finish</h4>
              <p className="text-gray-700 mb-2">Best for: Ceilings, low-traffic bedrooms, formal dining rooms</p>
              <p className="text-sm text-gray-600">Hides imperfections but harder to clean. Creates a sophisticated, non-reflective look.</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Eggshell Finish</h4>
              <p className="text-gray-700 mb-2">Best for: Living rooms, bedrooms, hallways</p>
              <p className="text-sm text-gray-600">Slight sheen, more washable than matte. Perfect balance of durability and elegance.</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Satin Finish</h4>
              <p className="text-gray-700 mb-2">Best for: Kitchens, bathrooms, kids' rooms, high-traffic areas</p>
              <p className="text-sm text-gray-600">Durable and easy to clean. Resists moisture and stains well.</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Semi-Gloss Finish</h4>
              <p className="text-gray-700 mb-2">Best for: Trim, doors, cabinets, bathrooms</p>
              <p className="text-sm text-gray-600">Highly durable and moisture-resistant. Easy to clean and maintain.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <Palette className="w-8 h-8 text-primary" />
            <h3 className="text-2xl font-bold text-gray-900">Room-by-Room Color Guide</h3>
          </div>

          <div className="space-y-4 mb-8">
            <div className="border-l-4 border-primary pl-4">
              <h4 className="font-semibold text-gray-900 mb-2">Living Room</h4>
              <p className="text-gray-700">Warm neutrals, soft blues, or earthy greens create welcoming spaces. Consider natural light when choosing colors.</p>
            </div>

            <div className="border-l-4 border-primary pl-4">
              <h4 className="font-semibold text-gray-900 mb-2">Bedroom</h4>
              <p className="text-gray-700">Calming colors like soft blues, greens, or lavenders promote relaxation. Avoid overly stimulating bright colors.</p>
            </div>

            <div className="border-l-4 border-primary pl-4">
              <h4 className="font-semibold text-gray-900 mb-2">Kitchen</h4>
              <p className="text-gray-700">White, cream, or light colors make spaces feel larger. Accent walls in bold colors can add personality.</p>
            </div>

            <div className="border-l-4 border-primary pl-4">
              <h4 className="font-semibold text-gray-900 mb-2">Bathroom</h4>
              <p className="text-gray-700">Spa-like blues and greens, or classic white for a clean look. Use moisture-resistant formulas.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="w-8 h-8 text-primary" />
            <h3 className="text-2xl font-bold text-gray-900">Pro Tips</h3>
          </div>

          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span>Test colors in your space with sample sizes before committing</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span>Consider how lighting changes throughout the day affects color perception</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span>Use primer on new drywall or when making dramatic color changes</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span>Choose washable finishes for high-traffic areas and rooms with children</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span>Darker colors can make large rooms feel cozier, while lighter colors open up small spaces</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl shadow-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Interior?</h3>
          <p className="text-orange-50 mb-6">
            Browse our extensive collection of interior paints and find the perfect colors for your space.
          </p>
          <a href="/products?category=interior" className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
            Shop Interior Paints
          </a>
        </div>
      </div>
    </div>
  );
}
