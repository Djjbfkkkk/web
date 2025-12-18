import { Star, Quote } from 'lucide-react';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import { AnimatedSection } from '../ui/AnimatedSection';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Mumbai',
      rating: 5,
      text: 'Working with Heritage Interiors was a dream! Their team transformed our outdated home into a modern masterpiece while maintaining warmth and character. The attention to detail is unmatched.',
      project: 'Full Home Interior',
    },
    {
      name: 'Priya Sharma',
      location: 'Delhi',
      rating: 5,
      text: 'Our modular kitchen is absolutely stunning. The design team understood our needs perfectly and delivered beyond expectations. The quality of materials and craftsmanship is exceptional.',
      project: 'Modular Kitchen',
    },
    {
      name: 'Amit Patel',
      location: 'Bangalore',
      rating: 5,
      text: 'As a business owner, I needed my office to reflect professionalism and modernity. Heritage Interiors delivered exactly that. The project was completed on time and within budget.',
      project: 'Commercial Interior',
    },
    {
      name: 'Sneha Reddy',
      location: 'Hyderabad',
      rating: 5,
      text: 'The renovation of our ancestral home was handled with such care and respect. They preserved the heritage elements while adding modern functionality. Truly masters of their craft.',
      project: 'Renovation Project',
    },
    {
      name: 'Vikram Singh',
      location: 'Pune',
      rating: 5,
      text: 'From the first consultation to the final handover, the experience was seamless. The 3D designs helped us visualize everything, and the execution was flawless. Highly recommend!',
      project: 'Bedroom & Wardrobe',
    },
    {
      name: 'Meera Joshi',
      location: 'Chennai',
      rating: 5,
      text: 'Their century-old legacy speaks for itself. The combination of traditional craftsmanship and modern design sensibility is what sets them apart. Our home is now our favorite place to be.',
      project: 'Living & Dining',
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionTitle
            subtitle="Client Stories"
            title="Loved by Homeowners"
          />
          <div className="flex items-center justify-center space-x-4 mb-12">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">4.8</span>
            <span className="text-gray-600 dark:text-gray-400">Google Rating</span>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index}>
              <Card className="h-full">
                <div className="p-6 flex flex-col h-full">
                  <Quote className="w-10 h-10 text-amber-700 dark:text-amber-500 mb-4 opacity-50" />
                  <p className="text-gray-700 dark:text-gray-300 mb-6 flex-grow leading-relaxed">
                    {testimonial.text}
                  </p>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <p className="font-bold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.location}
                    </p>
                    <p className="text-xs text-amber-700 dark:text-amber-500 mt-1">
                      {testimonial.project}
                    </p>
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
