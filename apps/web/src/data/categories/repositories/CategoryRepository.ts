import { Category, CreateCategoryParams } from '@domain/categories/models/category.model.ts';
import { CategoryRepository as ICategoryRepository } from '@domain/categories/repositories/category.repository.ts';
import { CategoryApiInterface } from '../api/CategoryApiInterface.ts';
import { CategoryMapper } from '../mappers/CategoryMapper.ts';

export class CategoryRepository implements ICategoryRepository {
  constructor(private readonly categoryApi: CategoryApiInterface) {}

  async getCategories(): Promise<Category[]> {
    const dtos = await this.categoryApi.fetchCategories();
    return dtos.map(CategoryMapper.toDomain);
  }

  async createCategory(params: CreateCategoryParams): Promise<Category> {
    const dto = CategoryMapper.toDto(params);
    const createdDto = await this.categoryApi.postCategory(dto);
    return CategoryMapper.toDomain(createdDto);
  }
}
