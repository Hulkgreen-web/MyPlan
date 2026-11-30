import { Category, CreateCategoryParams } from '../models/category.model.ts';
import { CategoryRepository } from '../repositories/category.repository.ts';
import { CategoryName, CategoryEstimatedAmount } from '../value-objects/index.ts';

export class CreateCategoryUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute(params: CreateCategoryParams): Promise<Category> {
    const name = new CategoryName(params.name);
    const estimatedAmount = new CategoryEstimatedAmount(params.estimatedAmount);

    return this.categoryRepository.createCategory({
      name: name.value,
      estimatedAmount: estimatedAmount.value,
    });
  }
}
