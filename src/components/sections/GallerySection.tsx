import { useState } from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { AnimatedSection } from '../ui/AnimatedSection';

type Category = 'all' | 'kitchen' | 'living' | 'bedroom' | 'office';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const categories = [
    { id: 'all' as Category, label: 'All Designs' },
    { id: 'kitchen' as Category, label: 'Kitchens' },
    { id: 'living' as Category, label: 'Living Rooms' },
    { id: 'bedroom' as Category, label: 'Bedrooms' },
    { id: 'office' as Category, label: 'Offices' },
  ];

  const designs = [
    { category: 'kitchen', image: 'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg', title: 'Modern Kitchen', style: 'Contemporary' },
    { category: 'living', image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg', title: 'Luxury Living Room', style: 'Modern Luxury' },
    { category: 'bedroom', image: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg', title: 'Master Bedroom', style: 'Minimalist' },
    { category: 'kitchen', image: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg', title: 'Classic Kitchen', style: 'Traditional' },
    { category: 'office', image: 'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg', title: 'Corporate Office', style: 'Professional' },
    { category: 'living', image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg', title: 'Cozy Living Space', style: 'Scandinavian' },
    { category: 'bedroom', image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg', title: 'Elegant Bedroom', style: 'Classic' },
    { category: 'kitchen', image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg', title: 'Compact Kitchen', style: 'Space-Saving' },
    { category: 'office', image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg', title: 'Modern Workspace', style: 'Contemporary' },
  ];

  const filteredDesigns = activeCategory === 'all'
    ? designs
    : designs.filter(design => design.category === activeCategory);

  return (
    <section id="designs" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-black dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionTitle
            subtitle="Portfolio"
            title="Designs That Inspire Living"
            description="Explore our curated collection of completed projects across various design styles"
          />
        </AnimatedSection>

        <AnimatedSection>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-amber-700 text-white shadow-lg scale-105'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-700'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDesigns.map((design, index) => (
            <AnimatedSection key={index}>
              <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={design.image}
                    alt={design.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {design.title}
                  </h3>
                  <p className="text-amber-300 text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                    {design.style}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
