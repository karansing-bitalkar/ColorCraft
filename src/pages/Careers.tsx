import { Briefcase, MapPin, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Careers() {
  const openings = [
    {
      title: 'Senior Color Scientist',
      department: 'Research & Development',
      location: 'New York, NY',
      type: 'Full-time',
      description: 'Lead our color innovation team in developing next-generation paint formulas.'
    },
    {
      title: 'Digital Marketing Manager',
      department: 'Marketing',
      location: 'Remote',
      type: 'Full-time',
      description: 'Drive our digital marketing strategy and grow our online presence.'
    },
    {
      title: 'Customer Success Specialist',
      department: 'Customer Service',
      location: 'Los Angeles, CA',
      type: 'Full-time',
      description: 'Help our customers find perfect paint solutions for their projects.'
    },
    {
      title: 'Supply Chain Analyst',
      department: 'Operations',
      location: 'Chicago, IL',
      type: 'Full-time',
      description: 'Optimize our supply chain and ensure timely product delivery.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Join Our Team</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Help us bring color and innovation to the world. Explore exciting career opportunities at ColorCraft.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Work at ColorCraft?</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="text-center p-4">
              <div className="text-4xl mb-2">🎨</div>
              <h3 className="font-semibold text-gray-900 mb-2">Creative Environment</h3>
              <p className="text-gray-600 text-sm">Work with colors and innovation every day</p>
            </div>
            <div className="text-center p-4">
              <div className="text-4xl mb-2">💰</div>
              <h3 className="font-semibold text-gray-900 mb-2">Competitive Benefits</h3>
              <p className="text-gray-600 text-sm">Health insurance, 401(k), and more</p>
            </div>
            <div className="text-center p-4">
              <div className="text-4xl mb-2">📈</div>
              <h3 className="font-semibold text-gray-900 mb-2">Growth Opportunities</h3>
              <p className="text-gray-600 text-sm">Advance your career with us</p>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-6">Current Openings</h2>
        <div className="space-y-4">
          {openings.map((job, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                  <p className="text-gray-600 mb-3">{job.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {job.type}
                    </span>
                  </div>
                </div>
                <Button>Apply Now</Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl shadow-xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Don't see the right role?</h2>
          <p className="text-orange-50 mb-6 max-w-2xl mx-auto">
            We are always looking for talented individuals. Send us your resume and we will keep you in mind for future opportunities.
          </p>
          <Button variant="secondary" size="lg">
            Send Resume
          </Button>
        </div>
      </div>
    </div>
  );
}
