import { CategoryResponse, CreateCategory } from "shared";

export interface CategoryApiInterface {
    fetchCategories(): Promise<CategoryResponse[]>;
    postCategory(data: CreateCategory): Promise<CategoryResponse>;
}