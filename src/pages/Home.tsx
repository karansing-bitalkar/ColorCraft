import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Calculator, Palette, Shield, Award, Truck } from 'lucide-react';
import { Button } from '../components/ui/button';
import PaintCard from '../components/features/PaintCard';
import { FEATURED_PAINTS, PAINT_CATEGORIES } from '../constants/paints';
import { TESTIMONIALS } from '../constants/testimonials';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-50 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="paint-splash">
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md mb-6">
                <Sparkles className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium">100+ Premium Colors Available</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Transform Your Space with
                <span className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent"> Premium Paints</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Discover exceptional quality paints in stunning colors. From interior elegance to exterior durability, find the perfect finish for every project.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/products">
                  <Button size="lg" className="gap-2">
                    Explore Paints
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/color-visualizer">
                  <Button size="lg" variant="outline" className="gap-2">
                    <Palette className="w-5 h-5" />
                    Find Your Color
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&h=400&fit=crop" 
                  alt="Living room with painted walls"
                  className="rounded-2xl shadow-2xl hover-lift"
                />
                <img 
                  src="https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop" 
                  alt="Bedroom interior"
                  className="rounded-2xl shadow-2xl hover-lift mt-8"
                />
                <img 
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=400&fit=crop" 
                  alt="Modern kitchen"
                  className="rounded-2xl shadow-2xl hover-lift -mt-8"
                />
                <img 
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=400&fit=crop" 
                  alt="Exterior house"
                  className="rounded-2xl shadow-2xl hover-lift"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Paint Categories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Specialized paints for every surface and application
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {PAINT_CATEGORIES.map(category => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Paints */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Paints</h2>
              <p className="text-gray-600">Handpicked premium colors for your next project</p>
            </div>
            <Link to="/products">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {FEATURED_PAINTS.map(paint => (
              <PaintCard key={paint.id} paint={paint} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">10 Year Warranty</h3>
              <p className="text-gray-600">Premium quality guaranteed for a decade</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">On orders over $75 nationwide</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Award Winning</h3>
              <p className="text-gray-600">Recognized for excellence in quality</p>
            </div>
          </div>
        </div>
      </section>

      {/* Color Visualizer Promo */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-yellow-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                See Your Colors Come to Life
              </h2>
              <p className="text-xl text-orange-50 mb-8">
                Use our interactive color visualizer to preview how different paint colors will look in real rooms. Make confident color decisions before you buy.
              </p>
              <Link to="/color-visualizer">
                <Button size="lg" variant="secondary" className="gap-2">
                  <Palette className="w-5 h-5" />
                  Try Color Visualizer
                </Button>
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=600&fit=crop" 
                alt="Color visualizer preview"
                className="rounded-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Paint Calculator */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-orange-100 rounded-full px-4 py-2 mb-6">
                  <Calculator className="w-4 h-4 text-orange-600" />
                  <span className="text-sm font-medium text-orange-600">Free Tool</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Paint Calculator
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Calculate exactly how much paint you need for your project. Save money and avoid waste with our accurate estimation tool.
                </p>
                <Link to="/paint-calculator">
                  <Button size="lg">Calculate Paint Needed</Button>
                </Link>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-8">
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg shadow">
                    <p className="text-sm text-gray-600 mb-1">Room Length</p>
                    <p className="text-2xl font-bold text-gray-900">12 ft</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow">
                    <p className="text-sm text-gray-600 mb-1">Room Width</p>
                    <p className="text-2xl font-bold text-gray-900">10 ft</p>
                  </div>
                  <div className="bg-gradient-to-r from-orange-500 to-yellow-500 p-4 rounded-lg shadow-lg">
                    <p className="text-sm text-orange-100 mb-1">Paint Needed</p>
                    <p className="text-3xl font-bold text-white">2.5 gallons</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-gray-600">Trusted by thousands of homeowners and professionals</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map(testimonial => (
              <div key={testimonial.id} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed">{testimonial.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
