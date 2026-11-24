import { CategoryResponse, CreateCategory } from "shared";
import { CategoryApiInterface } from "./CategoryApiInterface.ts";
import { apiFetch } from "@/api.ts";

export class CategoryApi implements CategoryApiInterface {
    async fetchCategories(): Promise<CategoryResponse[]> {
        const response = await apiFetch('/categories');
        if (!response.ok) {
            const err = await response.json().catch(() => ({}));
            throw new Error(err.message || 'Failed to fetch categories from server');
        }
        return response.json();
    }

    async postCategory(data: CreateCategory): Promise<CategoryResponse> {
        const response = await apiFetch('/categories', {
            method: 'POST',
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const err = await response.json().catch(() => ({}));
            throw new Error(err.message || 'Failed to create category on server');
        }
        return response.json();
    }
}