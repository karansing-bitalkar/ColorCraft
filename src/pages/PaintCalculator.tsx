import { useState } from 'react';
import { Calculator, Info } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

export default function PaintCalculator() {
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('8');
  const [coats, setCoats] = useState('2');
  const [doors, setDoors] = useState('1');
  const [windows, setWindows] = useState('2');
  const [result, setResult] = useState<number | null>(null);

  const calculatePaint = () => {
    const l = parseFloat(length);
    const w = parseFloat(width);
    const h = parseFloat(height);
    const c = parseInt(coats);
    const d = parseInt(doors);
    const win = parseInt(windows);

    if (isNaN(l) || isNaN(w) || isNaN(h) || isNaN(c)) {
      return;
    }

    // Calculate wall area
    const wallArea = 2 * (l * h) + 2 * (w * h);
    
    // Subtract door and window areas (approximate)
    const doorArea = d * 21; // Standard door ~21 sq ft
    const windowArea = win * 15; // Standard window ~15 sq ft
    
    const paintableArea = wallArea - doorArea - windowArea;
    
    // Calculate paint needed (assuming 350 sq ft per gallon)
    const gallonsNeeded = (paintableArea * c) / 350;
    
    setResult(Math.ceil(gallonsNeeded * 10) / 10); // Round to 1 decimal
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md mb-4">
            <Calculator className="w-5 h-5 text-primary" />
            <span className="font-medium">Free Tool</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Paint Calculator</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Calculate exactly how much paint you need for your project and avoid waste
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Room Dimensions</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room Length (feet)
                </label>
                <Input
                  type="number"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  placeholder="Enter length"
                  min="0"
                  step="0.1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room Width (feet)
                </label>
                <Input
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  placeholder="Enter width"
                  min="0"
                  step="0.1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ceiling Height (feet)
                </label>
                <Input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Enter height"
                  min="0"
                  step="0.1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Coats
                </label>
                <select
                  value={coats}
                  onChange={(e) => setCoats(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="1">1 Coat</option>
                  <option value="2">2 Coats (Recommended)</option>
                  <option value="3">3 Coats</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Doors
                  </label>
                  <Input
                    type="number"
                    value={doors}
                    onChange={(e) => setDoors(e.target.value)}
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Windows
                  </label>
                  <Input
                    type="number"
                    value={windows}
                    onChange={(e) => setWindows(e.target.value)}
                    min="0"
                  />
                </div>
              </div>

              <Button onClick={calculatePaint} className="w-full" size="lg">
                Calculate Paint Needed
              </Button>
            </div>
          </div>

          {/* Results & Info */}
          <div className="space-y-6">
            {/* Result */}
            {result !== null && (
              <div className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl shadow-xl p-8 text-white">
                <h3 className="text-xl font-semibold mb-2 text-orange-50">Paint Needed</h3>
                <div className="text-5xl font-bold mb-4">{result} gallons</div>
                <p className="text-orange-50">
                  Based on {coats} coat{parseInt(coats) > 1 ? 's' : ''} with standard coverage of 350 sq ft per gallon
                </p>
              </div>
            )}

            {/* Tips */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-start gap-3 mb-4">
                <Info className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Helpful Tips</h3>
                </div>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Always round up and buy extra paint to ensure you have enough</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Two coats are recommended for best coverage and color depth</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Darker colors or painting over bold colors may require additional coats</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Textured surfaces may require 10-20% more paint</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Keep leftover paint for future touch-ups</span>
                </li>
              </ul>
            </div>

            {/* Coverage Guide */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Coverage Guide</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">1 Gallon</span>
                  <span className="text-gray-900 font-semibold">350-400 sq ft</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">1 Quart</span>
                  <span className="text-gray-900 font-semibold">90-100 sq ft</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">1 Pint</span>
                  <span className="text-gray-900 font-semibold">45-50 sq ft</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
