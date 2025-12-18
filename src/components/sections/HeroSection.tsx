import { ArrowRight, Play } from 'lucide-react';
import { Button } from '../ui/Button';

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-stone-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg')] bg-cover bg-center opacity-10"></div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/80 dark:to-black/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="animate-fadeIn">
          <div className="inline-block mb-4">
            <span className="text-amber-700 dark:text-amber-500 font-semibold text-sm uppercase tracking-wider bg-amber-100 dark:bg-amber-900/30 px-4 py-2 rounded-full">
              Since 1920 – 100+ Years of Excellence
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Designing Timeless
            <br />
            <span className="text-amber-700 dark:text-amber-500">Homes Since 1920</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Blending heritage craftsmanship with modern modular interiors to create homes that last generations
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="lg" className="flex items-center space-x-2">
              <span>Get Free Design Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="flex items-center space-x-2">
              <Play className="w-5 h-5" />
              <span>View Our Designs</span>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: '100+', label: 'Years Experience' },
              { number: '10,000+', label: 'Homes Designed' },
              { number: '50+', label: 'Expert Craftsmen' },
              { number: '4.8★', label: 'Customer Rating' },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg"
              >
                <div className="text-3xl md:text-4xl font-bold text-amber-700 dark:text-amber-500 mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-gray-400 dark:border-gray-600 flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-600 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
