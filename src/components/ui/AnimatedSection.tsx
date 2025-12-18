import { ReactNode } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: 'fadeIn' | 'slideUp' | 'slideLeft' | 'slideRight';
}

export function AnimatedSection({
  children,
  className = '',
  animation = 'fadeIn'
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  const animations = {
    fadeIn: 'opacity-0 animate-fadeIn',
    slideUp: 'opacity-0 translate-y-10 animate-slideUp',
    slideLeft: 'opacity-0 translate-x-10 animate-slideLeft',
    slideRight: 'opacity-0 -translate-x-10 animate-slideRight',
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-x-0 translate-y-0' : animations[animation]
      } ${className}`}
    >
      {children}
    </div>
  );
}
