import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden ${
        hover ? 'transition-all duration-300 hover:shadow-2xl hover:scale-105' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
