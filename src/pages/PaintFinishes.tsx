import { Sparkles, Info } from 'lucide-react';

export default function PaintFinishes() {
  const finishes = [
    {
      name: 'Flat/Matte',
      sheen: '0-5%',
      pros: ['Hides imperfections well', 'Sophisticated, elegant look', 'Minimizes glare', 'Best coverage'],
      cons: ['Difficult to clean', 'Not washable', 'Shows scuff marks easily', 'Less durable'],
      bestFor: ['Ceilings', 'Low-traffic bedrooms', 'Formal dining rooms', 'Adult spaces'],
      color: 'bg-gray-100'
    },
    {
      name: 'Eggshell',
      sheen: '10-25%',
      pros: ['Slight sheen adds warmth', 'More washable than flat', 'Good for moderate traffic', 'Hides minor flaws'],
      cons: ['Shows application marks', 'Not highly durable', 'Limited scrubability'],
      bestFor: ['Living rooms', 'Bedrooms', 'Hallways', 'Dining rooms'],
      color: 'bg-gray-200'
    },
    {
      name: 'Satin',
      sheen: '25-35%',
      pros: ['Durable and washable', 'Resists moisture', 'Easy to clean', 'Versatile'],
      cons: ['Shows imperfections', 'Application marks visible', 'Touch-ups can be noticeable'],
      bestFor: ['Kitchens', 'Bathrooms', 'Kids rooms', 'High-traffic areas'],
      color: 'bg-gray-300'
    },
    {
      name: 'Semi-Gloss',
      sheen: '35-70%',
      pros: ['Highly durable', 'Very easy to clean', 'Moisture resistant', 'Long-lasting'],
      cons: ['Highlights imperfections', 'Requires excellent prep', 'Can look too shiny on walls'],
      bestFor: ['Trim', 'Doors', 'Cabinets', 'Bathrooms'],
      color: 'bg-gray-400'
    },
    {
      name: 'Gloss/High-Gloss',
      sheen: '70-85%',
      pros: ['Maximum durability', 'Ultra washable', 'Dramatic look', 'Protective coating'],
      cons: ['Shows every flaw', 'Difficult application', 'Can be overwhelming', 'Requires perfect prep'],
      bestFor: ['Front doors', 'Furniture', 'Accent pieces', 'Railings'],
      color: 'bg-gray-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-primary" />
            <h1 className="text-5xl font-bold text-gray-900">Understanding Paint Finishes</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The complete guide to choosing the right sheen for every surface
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What is Paint Sheen?</h2>
          <p className="text-gray-700 mb-4">
            Paint sheen refers to how much light the paint reflects. It ranges from flat (no shine) 
            to high-gloss (maximum shine). The sheen level affects both the appearance and durability of the paint.
          </p>
          
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mt-6">
            <div className="flex items-start gap-3">
              <Info className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Key Principle</h3>
                <p className="text-gray-700">
                  The higher the sheen, the more durable and washable the paint - but it also shows imperfections more easily. 
                  Choose based on the room's function and wall condition.
                </p>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-6">Finish Comparison</h2>

        <div className="space-y-6 mb-8">
          {finishes.map((finish, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className={`h-24 ${finish.color} flex items-center justify-center`}>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900">{finish.name}</h3>
                  <p className="text-sm text-gray-700">Sheen Level: {finish.sheen}</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-6 mb-4">
                  <div>
                    <h4 className="font-semibold text-green-700 mb-3">Advantages</h4>
                    <ul className="space-y-2">
                      {finish.pros.map((pro, i) => (
                        <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-green-600">✓</span>
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-red-700 mb-3">Disadvantages</h4>
                    <ul className="space-y-2">
                      {finish.cons.map((con, i) => (
                        <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-red-600">✗</span>
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4 mt-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Best For:</h4>
                  <div className="flex flex-wrap gap-2">
                    {finish.bestFor.map((use, i) => (
                      <span key={i} className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">
                        {use}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Quick Selection Guide</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <span className="text-2xl">🏠</span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">For Walls in Living Spaces</h3>
                <p className="text-gray-700 text-sm">Eggshell or Satin provide the best balance of appearance and durability</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <span className="text-2xl">💧</span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">For Moisture-Prone Areas</h3>
                <p className="text-gray-700 text-sm">Satin or Semi-Gloss resist moisture and clean easily</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <span className="text-2xl">👶</span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">For Kids' Rooms</h3>
                <p className="text-gray-700 text-sm">Satin finish cleans easily while looking great</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <span className="text-2xl">🚪</span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">For Trim & Doors</h3>
                <p className="text-gray-700 text-sm">Semi-Gloss or Gloss provide durability and visual contrast</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <span className="text-2xl">⬆️</span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">For Ceilings</h3>
                <p className="text-gray-700 text-sm">Flat finish minimizes glare and hides imperfections</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl shadow-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Choose Your Perfect Finish?</h3>
          <p className="text-orange-50 mb-6">
            Browse our collection and filter by finish type to find exactly what you need.
          </p>
          <a href="/products" className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
            Shop All Paints
          </a>
        </div>
      </div>
    </div>
  );
}
