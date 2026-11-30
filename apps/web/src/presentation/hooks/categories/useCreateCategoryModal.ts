import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Category, CreateCategoryParams } from '@domain/categories/models/category.model.ts';
import { useCategoryUseCases } from '@/CompositionRoot.tsx';

export interface UseCreateCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (category: Category) => void;
}

export function useCreateCategoryModal({
  onClose,
  onSuccess,
}: UseCreateCategoryModalProps) {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');
  const { createCategoryUseCase } = useCategoryUseCases();

  const [name, setName] = useState('');
  const [estimatedAmount, setEstimatedAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setName('');
    setEstimatedAmount('');
    setError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedAmount = parseFloat(estimatedAmount);
    if (!name.trim()) {
      setError(isEn ? 'Name is required' : 'Le nom est obligatoire');
      return;
    }
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError(
        isEn
          ? 'Estimated amount must be greater than 0'
          : 'Le montant estimé doit être supérieur à 0'
      );
      return;
    }

    const params: CreateCategoryParams = {
      name: name.trim(),
      estimatedAmount: Math.round(parsedAmount * 100) / 100,
    };

    setIsSubmitting(true);
    try {
      const created = await createCategoryUseCase.execute(params);
      resetForm();
      onSuccess?.(created);
      onClose();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : '';
      setError(
        message ||
          (isEn ? 'Failed to create category' : 'Échec de la création de la catégorie')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    t,
    isEn,
    name,
    setName,
    estimatedAmount,
    setEstimatedAmount,
    isSubmitting,
    error,
    handleSubmit,
    handleClose,
  };
}
