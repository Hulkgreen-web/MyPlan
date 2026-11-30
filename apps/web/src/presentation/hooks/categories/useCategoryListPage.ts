import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCategories } from './useCategories.ts';

export function useCategoryListPage() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');

  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    categories,
    isLoading,
    error,
    fetchCategories,
  } = useCategories();

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleCategoryCreated = () => {
    fetchCategories();
  };

  return {
    t,
    isEn,
    categories,
    isLoading,
    error,
    isModalOpen,
    openModal,
    closeModal,
    handleCategoryCreated,
  };
}
