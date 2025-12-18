import { ReactNode } from 'react';

interface SectionTitleProps {
  subtitle?: string;
  title: string | ReactNode;
  description?: string;
  centered?: boolean;
}

export function SectionTitle({ subtitle, title, description, centered = true }: SectionTitleProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      {subtitle && (
        <p className="text-amber-700 dark:text-amber-500 font-semibold text-sm uppercase tracking-wide mb-2">
          {subtitle}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
