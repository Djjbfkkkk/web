import { Award, Users, Building2, TrendingUp } from 'lucide-react';
import { SectionTitle } from '../ui/SectionTitle';
import { AnimatedSection } from '../ui/AnimatedSection';

export function LegacySection() {
  const milestones = [
    { year: '1920', event: 'Founded with traditional woodwork craftsmanship' },
    { year: '1960', event: 'Expanded to complete home furniture solutions' },
    { year: '1990', event: 'Pioneered modular kitchen designs in the region' },
    { year: '2010', event: 'Launched full-service interior design studio' },
    { year: '2020', event: '100 years of excellence - 10,000+ homes completed' },
  ];

  const highlights = [
    { icon: Award, title: '100+ Years', description: 'Of Interior Excellence' },
    { icon: Users, title: '10,000+', description: 'Happy Homeowners' },
    { icon: Building2, title: 'Multi-City', description: 'Presence & Service' },
    { icon: TrendingUp, title: 'In-house', description: 'Manufacturing Unit' },
  ];

  return (
    <section id="legacy" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionTitle
            subtitle="Our Heritage"
            title="A Century of Interior Excellence"
            description="Founded in 1920, our journey spans over 100 years in home décor and interior craftsmanship"
          />
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 group"
                >
                  <div className="flex-shrink-0 w-20 text-right">
                    <span className="text-2xl font-bold text-amber-700 dark:text-amber-500">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="flex-grow border-l-2 border-amber-700 dark:border-amber-500 pl-6 pb-8 relative">
                    <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-amber-700 dark:bg-amber-500 group-hover:scale-125 transition-transform"></div>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {milestone.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg"
                alt="Heritage craftsmanship"
                className="rounded-lg shadow-2xl w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-3xl font-bold">1920 - 2024</p>
                <p className="text-lg">Crafting Excellence</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-stone-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-xl text-center hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <item.icon className="w-12 h-12 text-amber-700 dark:text-amber-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
