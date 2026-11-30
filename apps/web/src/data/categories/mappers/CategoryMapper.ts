import { CategoryResponse, CreateCategory } from 'shared';
import { Category, CreateCategoryParams } from '@domain/categories/models/category.model.ts';

export class CategoryMapper {
  static toDomain(dto: CategoryResponse): Category {
    return Category.create({
      id: dto.id,
      name: dto.name,
      estimatedAmount: Number(dto.estimatedAmount),
    });
  }

  static toDto(domain: CreateCategoryParams): CreateCategory {
    return {
      name: domain.name,
      estimatedAmount: domain.estimatedAmount,
    };
  }
}
