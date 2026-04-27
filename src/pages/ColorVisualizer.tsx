import { useState } from 'react';
import { PAINT_COLORS } from '../constants/paints';

const ROOM_IMAGES = [
  { id: 'living', name: 'Living Room', url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop' },
  { id: 'bedroom', name: 'Bedroom', url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop' },
  { id: 'kitchen', name: 'Kitchen', url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&h=800&fit=crop' },
  { id: 'bathroom', name: 'Bathroom', url: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200&h=800&fit=crop' },
];

export default function ColorVisualizer() {
  const [selectedRoom, setSelectedRoom] = useState(ROOM_IMAGES[0]);
  const [selectedColor, setSelectedColor] = useState(PAINT_COLORS[0]);
  const [colorCategory, setColorCategory] = useState('all');

  const colorCategories = [
    { id: 'all', name: 'All Colors' },
    { id: 'whites', name: 'Whites & Neutrals', range: [0, 15] },
    { id: 'grays', name: 'Grays', range: [15, 30] },
    { id: 'blues', name: 'Blues', range: [30, 42] },
    { id: 'greens', name: 'Greens', range: [42, 54] },
    { id: 'yellows', name: 'Yellows', range: [54, 64] },
    { id: 'oranges', name: 'Oranges', range: [64, 72] },
    { id: 'reds', name: 'Reds & Pinks', range: [72, 82] },
    { id: 'purples', name: 'Purples', range: [82, 90] },
    { id: 'browns', name: 'Browns', range: [90, 98] },
  ];

  const filteredColors = colorCategory === 'all' 
    ? PAINT_COLORS 
    : PAINT_COLORS.slice(
        colorCategories.find(c => c.id === colorCategory)?.range[0] || 0,
        colorCategories.find(c => c.id === colorCategory)?.range[1] || PAINT_COLORS.length
      );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Color Visualizer</h1>
          <p className="text-lg text-gray-600">See how different colors look in real rooms before you buy</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Visualizer */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Room Preview */}
              <div className="relative aspect-video">
                <img 
                  src={selectedRoom.url} 
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                />
                <div 
                  className="absolute inset-0 mix-blend-multiply opacity-40"
                  style={{ backgroundColor: selectedColor.hex }}
                />
              </div>

              {/* Room Info */}
              <div className="p-6 border-b">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{selectedRoom.name}</h3>
                    <p className="text-gray-600">with {selectedColor.name}</p>
                  </div>
                  <div 
                    className="w-16 h-16 rounded-lg shadow-lg border-2 border-white"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                </div>
              </div>

              {/* Room Selector */}
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Select Room Type</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {ROOM_IMAGES.map(room => (
                    <button
                      key={room.id}
                      onClick={() => setSelectedRoom(room)}
                      className={`relative rounded-lg overflow-hidden border-2 transition-all hover:scale-105 ${
                        selectedRoom.id === room.id ? 'border-primary shadow-lg' : 'border-transparent'
                      }`}
                    >
                      <img 
                        src={room.url} 
                        alt={room.name}
                        className="w-full aspect-video object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2">
                        <span className="text-white text-sm font-medium">{room.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Color Palette */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Choose a Color</h3>

              {/* Color Categories */}
              <div className="mb-4">
                <select
                  value={colorCategory}
                  onChange={(e) => setColorCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {colorCategories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Color Grid */}
              <div className="grid grid-cols-5 gap-2 max-h-[500px] overflow-y-auto pr-2">
                {filteredColors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(color)}
                    className={`aspect-square rounded-lg border-2 transition-all hover:scale-110 relative group ${
                      selectedColor.hex === color.hex ? 'border-gray-900 shadow-lg scale-110' : 'border-gray-200'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {selectedColor.hex === color.hex && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {/* Selected Color Info */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Selected Color</h4>
                <p className="text-lg font-medium text-primary">{selectedColor.name}</p>
                <p className="text-sm text-gray-600 mt-1">Hex: {selectedColor.hex}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
