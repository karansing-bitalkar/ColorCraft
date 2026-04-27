import { CloudRain, Sun, Shield, Paintbrush } from 'lucide-react';

export default function ExteriorPaintGuide() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">Exterior Paint Guide</h1>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=400&fit=crop" 
            alt="House exterior"
            className="w-full h-64 object-cover rounded-xl mb-8"
          />

          <p className="text-xl text-gray-700 leading-relaxed mb-8">
            Exterior paint must withstand harsh weather conditions while maintaining curb appeal. 
            Choose the right paint to protect and beautify your home for years to come.
          </p>

          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Weather Protection</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <CloudRain className="w-8 h-8 text-blue-600 mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Rain & Moisture</h3>
              <p className="text-gray-700">
                Our exterior paints create a waterproof barrier that prevents moisture penetration, 
                protecting against rot, mold, and mildew.
              </p>
            </div>

            <div className="bg-yellow-50 rounded-xl p-6">
              <Sun className="w-8 h-8 text-yellow-600 mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">UV Resistance</h3>
              <p className="text-gray-700">
                Advanced UV-blocking technology prevents fading and color degradation, 
                keeping your home looking vibrant year after year.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-6">Finish Selection for Exteriors</h2>

          <div className="space-y-4 mb-8">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Flat/Matte Finish</h4>
              <p className="text-gray-700 mb-2">Best for: Siding, older homes with imperfections</p>
              <p className="text-sm text-gray-600">Hides surface flaws well. Requires touch-ups more often than glossy finishes.</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Satin Finish</h4>
              <p className="text-gray-700 mb-2">Best for: Vinyl siding, wood siding, fiber cement</p>
              <p className="text-sm text-gray-600">Most popular choice. Durable, easy to clean, and resists mildew well.</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Semi-Gloss Finish</h4>
              <p className="text-gray-700 mb-2">Best for: Trim, doors, shutters, railings</p>
              <p className="text-sm text-gray-600">Highly durable and easy to clean. Excellent moisture resistance.</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Gloss Finish</h4>
              <p className="text-gray-700 mb-2">Best for: Front doors, accent features</p>
              <p className="text-sm text-gray-600">Maximum durability and shine. Creates a dramatic focal point.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <Paintbrush className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Surface Preparation</h2>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-gray-900 mb-4">Essential Prep Steps:</h3>
            <ol className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="font-bold text-primary">1.</span>
                <span>Clean all surfaces thoroughly to remove dirt, mildew, and chalking</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">2.</span>
                <span>Scrape off any loose or peeling paint</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">3.</span>
                <span>Repair cracks, holes, and damaged areas with appropriate filler</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">4.</span>
                <span>Sand rough areas for a smooth surface</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">5.</span>
                <span>Apply primer to bare wood, metal, or previously unpainted surfaces</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">6.</span>
                <span>Caulk gaps and joints to prevent water infiltration</span>
              </li>
            </ol>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-6">Color Selection Tips</h2>

          <ul className="space-y-3 text-gray-700 mb-8">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Consider your neighborhood and HOA guidelines</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Choose colors that complement your roof and landscaping</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Light colors reflect heat and can reduce cooling costs</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Dark colors absorb heat and may fade faster in sunny climates</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Use accent colors on trim and doors to add character</span>
            </li>
          </ul>

          <h2 className="text-3xl font-bold text-gray-900 mb-6">When to Paint</h2>

          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4"><strong>Best Conditions:</strong></p>
            <ul className="space-y-2 text-gray-700">
              <li>• Temperature: 50-85°F</li>
              <li>• Humidity: Below 70%</li>
              <li>• Weather: No rain forecasted for 24-48 hours</li>
              <li>• Time of Day: Mid-morning to early afternoon (avoid dew)</li>
              <li>• Season: Spring and fall are ideal in most climates</li>
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl shadow-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Protect Your Home's Exterior</h3>
          <p className="text-orange-50 mb-6">
            Explore our premium exterior paint collection designed to withstand the elements.
          </p>
          <a href="/products?category=exterior" className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
            Shop Exterior Paints
          </a>
        </div>
      </div>
    </div>
  );
}
