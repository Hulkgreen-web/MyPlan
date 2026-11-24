import React from 'react';
import { Category } from '@domain/categories/models/category.model.ts';

interface CategoryItemProps {
  category: Category;
}

export const CategoryItem: React.FC<CategoryItemProps> = ({ category }) => {
  return (
    <li className="flex justify-between items-center bg-base-200 p-4 rounded-box border border-base-content/5 hover:border-base-content/20 transition-colors">
      <span className="font-semibold text-lg text-base-content">{category.name}</span>
      <div className="badge badge-primary badge-lg font-bold py-3.5 px-4 text-base">
        {category.estimatedAmount.toFixed(2)} €
      </div>
    </li>
  );
};
