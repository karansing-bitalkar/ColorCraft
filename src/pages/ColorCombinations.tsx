import { Palette, Heart, Sparkles } from 'lucide-react';

export default function ColorCombinations() {
  const combinations = [
    {
      name: 'Modern Minimalist',
      colors: ['#FFFFFF', '#2C3E50', '#95A5A6'],
      description: 'Clean, sophisticated palette perfect for contemporary spaces'
    },
    {
      name: 'Coastal Retreat',
      colors: ['#E8F4F8', '#5DADE2', '#F4F6F7'],
      description: 'Serene blues and whites evoke seaside tranquility'
    },
    {
      name: 'Earthy Warmth',
      colors: ['#D4A574', '#8B7355', '#F5E6D3'],
      description: 'Warm terracotta and sand tones create cozy atmospheres'
    },
    {
      name: 'Forest Haven',
      colors: ['#2E7D32', '#81C784', '#F1F8E9'],
      description: 'Nature-inspired greens bring the outdoors inside'
    },
    {
      name: 'Urban Chic',
      colors: ['#424242', '#BDBDBD', '#FFFFFF'],
      description: 'Sophisticated grays for a modern industrial look'
    },
    {
      name: 'Sunset Vibes',
      colors: ['#FF6B6B', '#FFA07A', '#FFE5B4'],
      description: 'Warm coral and peach tones for energetic spaces'
    },
    {
      name: 'Lavender Dreams',
      colors: ['#E6E6FA', '#9370DB', '#F8F8FF'],
      description: 'Soft purples create calming, elegant environments'
    },
    {
      name: 'Classic Elegance',
      colors: ['#1A1A2E', '#C5B358', '#EAEAEA'],
      description: 'Navy and gold for timeless sophistication'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Palette className="w-10 h-10 text-primary" />
            <h1 className="text-5xl font-bold text-gray-900">Color Combinations</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover perfectly curated color palettes to inspire your next project
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Color Theory Basics</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-3">60-30-10 Rule</h3>
              <p className="text-gray-700 text-sm">
                60% dominant color, 30% secondary color, 10% accent color for balanced design
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Complementary Colors</h3>
              <p className="text-gray-700 text-sm">
                Colors opposite on the color wheel create vibrant, dynamic contrast
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Analogous Colors</h3>
              <p className="text-gray-700 text-sm">
                Adjacent colors on the wheel create harmonious, cohesive palettes
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-6">Curated Palettes</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {combinations.map((combo, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="h-32 flex">
                {combo.colors.map((color, colorIndex) => (
                  <div
                    key={colorIndex}
                    className="flex-1 relative group cursor-pointer"
                    style={{ backgroundColor: color }}
                  >
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
                    <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-xs font-mono bg-white px-2 py-1 rounded shadow">
                        {color}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{combo.name}</h3>
                <p className="text-gray-700">{combo.description}</p>
                <div className="flex gap-2 mt-4">
                  <button className="text-sm text-primary hover:underline">
                    Save Palette
                  </button>
                  <span className="text-gray-400">•</span>
                  <button className="text-sm text-primary hover:underline">
                    Shop Colors
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Tips for Choosing Colors</h2>
          </div>

          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Start with a favorite piece (artwork, rug, or furniture) and build your palette around it</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Consider the mood you want to create - warm colors energize, cool colors calm</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Test colors in your actual space with sample sizes before committing</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Use lighter shades of the same color for a monochromatic, cohesive look</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Don't forget about undertones - they affect how colors appear together</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Balance bold accent colors with plenty of neutrals for visual rest</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl shadow-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Try Our Color Visualizer</h3>
          <p className="text-orange-50 mb-6">
            See these color combinations come to life in different room settings with our interactive visualizer tool.
          </p>
          <a href="/color-visualizer" className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
            Launch Visualizer
          </a>
        </div>
      </div>
    </div>
  );
}
