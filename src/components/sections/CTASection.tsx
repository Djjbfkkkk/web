import { ArrowRight, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import { AnimatedSection } from '../ui/AnimatedSection';

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800 dark:from-amber-900 dark:via-amber-800 dark:to-amber-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Your Dream Home Starts Here
            </h2>
            <p className="text-xl text-amber-100 mb-10 max-w-3xl mx-auto">
              Let our century of expertise transform your space into something extraordinary.
              Book your free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-amber-700 hover:bg-gray-100 flex items-center space-x-2"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-amber-700 flex items-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Call Us Now</span>
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
