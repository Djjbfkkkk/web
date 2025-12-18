import { MapPin, Calendar, Home } from 'lucide-react';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Card } from '../components/ui/Card';
import { AnimatedSection } from '../components/ui/AnimatedSection';

export function ProjectsPage() {
  const projects = [
    {
      type: 'Residential',
      title: 'Modern Villa Interior',
      location: 'Bangalore',
      date: '2024',
      area: '3500 sq.ft',
      description: 'Complete home interior with contemporary design, featuring open-plan living, modular kitchen, and luxury bedrooms.',
      images: [
        'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
        'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg',
        'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg',
      ],
    },
    {
      type: 'Residential',
      title: 'Luxury Apartment Renovation',
      location: 'Mumbai',
      date: '2024',
      area: '2200 sq.ft',
      description: 'Full renovation of a luxury apartment with Italian marble, designer lighting, and smart home integration.',
      images: [
        'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
        'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg',
      ],
    },
    {
      type: 'Commercial',
      title: 'Tech Startup Office',
      location: 'Gurgaon',
      date: '2023',
      area: '5000 sq.ft',
      description: 'Modern office space with collaborative work areas, private cabins, and a vibrant breakout zone.',
      images: [
        'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg',
        'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
        'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg',
      ],
    },
    {
      type: 'Residential',
      title: 'Heritage Home Restoration',
      location: 'Delhi',
      date: '2023',
      area: '4000 sq.ft',
      description: 'Careful restoration of a 1950s home, blending original architectural elements with modern amenities.',
      images: [
        'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg',
        'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg',
        'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
      ],
    },
    {
      type: 'Commercial',
      title: 'Boutique Retail Store',
      location: 'Chennai',
      date: '2023',
      area: '1500 sq.ft',
      description: 'High-end retail space with custom display units, elegant lighting, and a sophisticated customer experience.',
      images: [
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
        'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg',
        'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg',
      ],
    },
    {
      type: 'Residential',
      title: 'Compact Smart Apartment',
      location: 'Pune',
      date: '2023',
      area: '1200 sq.ft',
      description: 'Space-optimized design for a compact apartment with multifunctional furniture and smart storage solutions.',
      images: [
        'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg',
        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
        'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg',
      ],
    },
  ];

  return (
    <div className="pt-24 bg-white dark:bg-gray-900">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle
              subtitle="Our Work"
              title="Featured Projects"
              description="Explore our portfolio of completed residential and commercial projects"
            />
          </AnimatedSection>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <AnimatedSection key={index}>
                <Card hover={false} className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {project.images.map((image, imgIndex) => (
                      <div
                        key={imgIndex}
                        className={`relative overflow-hidden ${
                          imgIndex === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${project.title} - ${imgIndex + 1}`}
                          className="w-full h-64 lg:h-full object-cover hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="p-8">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-500 px-4 py-1 rounded-full text-sm font-semibold">
                        {project.type}
                      </span>
                      <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {project.date}
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
                        <MapPin className="w-4 h-4 mr-1" />
                        {project.location}
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
                        <Home className="w-4 h-4 mr-1" />
                        {project.area}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
