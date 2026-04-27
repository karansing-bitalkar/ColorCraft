import { Calendar, Award, Newspaper } from 'lucide-react';

export default function Press() {
  const pressReleases = [
    {
      date: '2024-01-15',
      title: 'ColorCraft Launches Revolutionary Eco-Friendly Paint Line',
      excerpt: 'New sustainable paint collection reduces environmental impact by 40% while maintaining premium quality.'
    },
    {
      date: '2023-12-10',
      title: 'ColorCraft Wins Industry Excellence Award',
      excerpt: 'Recognized for innovation in color technology and customer satisfaction.'
    },
    {
      date: '2023-11-05',
      title: 'ColorCraft Expands to 50 New Retail Locations',
      excerpt: 'Nationwide expansion brings premium paints closer to customers across the country.'
    }
  ];

  const mediaKit = [
    { name: 'Company Logo (PNG)', size: '2.4 MB' },
    { name: 'Product Images (ZIP)', size: '15.8 MB' },
    { name: 'Brand Guidelines (PDF)', size: '5.2 MB' },
    { name: 'Press Kit (ZIP)', size: '25.6 MB' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">Press & Media</h1>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Newspaper className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Latest News</h2>
          </div>
          
          <div className="space-y-6">
            {pressReleases.map((release, index) => (
              <div key={index} className="border-b pb-6 last:border-b-0">
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{new Date(release.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{release.title}</h3>
                <p className="text-gray-700">{release.excerpt}</p>
                <button className="text-primary hover:underline mt-2">Read more →</button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-gray-900">Awards & Recognition</h2>
          </div>
          
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span><strong>2024:</strong> Best Eco-Friendly Paint Product - Green Building Awards</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span><strong>2023:</strong> Industry Excellence Award - National Paint Association</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span><strong>2023:</strong> Customer Choice Award - Home Improvement Magazine</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span><strong>2022:</strong> Innovation in Color Technology - Design Excellence Awards</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Media Resources</h2>
          <div className="space-y-3">
            {mediaKit.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="font-medium text-gray-900">{item.name}</span>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">{item.size}</span>
                  <button className="text-primary hover:underline">Download</button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Media Inquiries</h3>
            <p className="text-gray-700 mb-2">For press inquiries, please contact:</p>
            <p className="text-gray-900"><strong>Email:</strong> press@colorcraft.com</p>
            <p className="text-gray-900"><strong>Phone:</strong> (555) 123-4567</p>
          </div>
        </div>
      </div>
    </div>
  );
}
