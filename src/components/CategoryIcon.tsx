import React from 'react';
import {
  ShoppingBag,
  Hospital,
  Pill,
  HeartHandshake,
  Laptop,
} from 'lucide-react';
import type { ServiceCategory } from '../types';

interface CategoryIconProps {
  category: ServiceCategory;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  category,
  className = 'w-7 h-7',
}) => {
  switch (category) {
    case 'groceries':
      return <ShoppingBag className={className} aria-hidden="true" />;
    case 'hospital':
      return <Hospital className={className} aria-hidden="true" />;
    case 'pharmacy':
      return <Pill className={className} aria-hidden="true" />;
    case 'companionship':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'tech':
      return <Laptop className={className} aria-hidden="true" />;
  }
};
