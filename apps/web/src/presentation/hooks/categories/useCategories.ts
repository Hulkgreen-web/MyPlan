import { useState, useEffect, useCallback } from 'react';
import { Category, CreateCategoryParams } from '@domain/categories/models/category.model.ts';
import { useCategoryUseCases } from '@/CompositionRoot.tsx';

export function useCategories() {
  const { getCategoryUseCase, createCategoryUseCase } = useCategoryUseCases();

  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getCategoryUseCase.execute();
      setCategories(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load categories');
    } finally {
      setIsLoading(false);
    }
  }, [getCategoryUseCase]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const createCategory = useCallback(
    async (params: CreateCategoryParams): Promise<Category> => {
      const newCategory = await createCategoryUseCase.execute(params);
      setCategories((prev) => [...prev, newCategory]);
      return newCategory;
    },
    [createCategoryUseCase]
  );

  return {
    categories,
    isLoading,
    error,
    fetchCategories,
    createCategory,
  };
}
