import { Palette, Users, Award, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">About ColorCraft</h1>
        
        <div className="prose prose-lg max-w-none">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              Since 2010, ColorCraft has been at the forefront of premium paint manufacturing, 
              delivering exceptional quality and innovative color solutions to homes and businesses worldwide.
            </p>
            
            <img 
              src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1200&h=400&fit=crop" 
              alt="Paint manufacturing"
              className="w-full h-64 object-cover rounded-xl mb-8"
            />

            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-700 mb-4">
              Founded by a team of passionate color scientists and design experts, ColorCraft was born 
              from a simple vision: to create paints that not only beautify spaces but also stand the test of time.
            </p>
            <p className="text-gray-700 mb-6">
              Our commitment to quality, innovation, and sustainability has made us a trusted name 
              among homeowners, interior designers, and professional contractors alike.
            </p>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-orange-50 p-6 rounded-xl">
                <Palette className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">10,000+ Colors</h3>
                <p className="text-gray-700">Our extensive palette ensures you find the perfect shade</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-xl">
                <Users className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">2M+ Customers</h3>
                <p className="text-gray-700">Trusted by millions of satisfied customers worldwide</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-xl">
                <Award className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">50+ Awards</h3>
                <p className="text-gray-700">Recognized for excellence in quality and innovation</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-xl">
                <Heart className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Eco-Friendly</h3>
                <p className="text-gray-700">Committed to sustainable and non-toxic formulations</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Quality First:</strong> Every batch is rigorously tested for durability and color accuracy</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Innovation:</strong> Continuously developing new formulas and finishes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Sustainability:</strong> Using eco-friendly materials and processes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Customer Focus:</strong> Your satisfaction is our top priority</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
