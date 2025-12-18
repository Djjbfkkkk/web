import { Home, Utensils, Sofa, Bed, Building, Wrench } from 'lucide-react';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import { AnimatedSection } from '../ui/AnimatedSection';

export function ServicesSection() {
  const services = [
    {
      icon: Utensils,
      title: 'Modular Kitchens',
      description: 'Custom layouts, premium materials, ergonomic designs with modern finishes',
      features: ['Smart Storage', 'Premium Hardware', 'Custom Layouts'],
      image: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg',
    },
    {
      icon: Home,
      title: 'Full Home Interiors',
      description: 'Complete home transformation from living to bedroom spaces',
      features: ['Turnkey Solutions', 'End-to-End Service', 'Single Timeline'],
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
    },
    {
      icon: Sofa,
      title: 'Living & Dining',
      description: 'Elegant spaces designed for comfort and social gatherings',
      features: ['Custom Furniture', 'Space Planning', 'Lighting Design'],
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
    },
    {
      icon: Bed,
      title: 'Bedrooms & Wardrobes',
      description: 'Personalized sanctuaries with optimized storage solutions',
      features: ['Walk-in Closets', 'Built-in Storage', 'Luxury Finishes'],
      image: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg',
    },
    {
      icon: Building,
      title: 'Commercial Interiors',
      description: 'Professional office and retail space design solutions',
      features: ['Brand Integration', 'Productivity Focus', 'Modern Aesthetics'],
      image: 'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg',
    },
    {
      icon: Wrench,
      title: 'Renovation & Turnkey',
      description: 'Complete renovation services from concept to completion',
      features: ['Project Management', 'Quality Control', 'Timely Delivery'],
      image: 'https://images.pexels.com/photos/6489093/pexels-photo-6489093.jpeg',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-black dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionTitle
            subtitle="What We Do"
            title="Complete Interior Solutions Under One Roof"
            description="From modular kitchens to full home makeovers, we bring your vision to life with precision and care"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={index}>
              <Card>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <service.icon className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-500 px-3 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
