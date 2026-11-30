import { Category, CreateCategoryParams } from "../models/category.model.ts";


export interface CategoryRepository {
    getCategories(): Promise<Category[]>;
    createCategory(params: CreateCategoryParams): Promise<Category>;
}