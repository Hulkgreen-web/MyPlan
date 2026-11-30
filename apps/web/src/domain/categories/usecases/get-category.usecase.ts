import { Category } from "../models/category.model.ts";
import { CategoryRepository } from "../repositories/category.repository.ts";

export class GetCategoryUseCase {
    constructor(private readonly categoryRepository: CategoryRepository) {}

    async execute(): Promise<Category[]> {
        return this.categoryRepository.getCategories();
    }
}