import React from 'react';
import { useCategoryListPage } from '@presentation/hooks/categories/useCategoryListPage.ts';
import { CategoryItem } from '@presentation/components/categories/components/CategoryItem.tsx';
import { CreateCategoryModal } from '@presentation/components/categories/components/CreateCategoryModal.tsx';

export const CategoryListPage: React.FC = () => {
  const {
    t,
    isEn,
    categories,
    isLoading,
    error,
    isModalOpen,
    openModal,
    closeModal,
    handleCategoryCreated,
  } = useCategoryListPage();

  return (
    <div className="card bg-base-100 shadow-xl border border-base-content/10 w-full max-w-3xl">
      <div className="card-body p-6 sm:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
            <h1 className="card-title text-3xl font-bold text-base-content">
              {t('categories.title', { defaultValue: isEn ? 'Categories' : 'Catégories' })}
            </h1>
            <span className="badge badge-neutral badge-lg font-semibold">
              {categories.length}
            </span>
          </div>

          <button
            onClick={openModal}
            className="btn btn-primary gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            {t('categories.new', { defaultValue: isEn ? 'New category' : 'Nouvelle catégorie' })}
          </button>
        </div>

        {/* Error alert */}
        {error && (
          <div className="alert alert-warning mb-6">
            <span>{error}</span>
          </div>
        )}

        {/* Categories list */}
        {isLoading ? (
          <div className="flex justify-center items-center py-16">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        ) : categories.length === 0 ? (
          <div className="card bg-base-200/50 border border-dashed border-base-content/20 py-12 px-4 text-center items-center">
            <p className="text-base-content/60 mb-4">
              {t('categories.no_categories', {
                defaultValue: isEn ? 'No categories yet.' : 'Aucune catégorie pour le moment.',
              })}
            </p>
            <button
              onClick={openModal}
              className="btn btn-outline btn-primary btn-sm"
            >
              {t('categories.create_title', {
                defaultValue: isEn ? 'Create category' : 'Créer une catégorie',
              })}
            </button>
          </div>
        ) : (
          <ul className="space-y-3">
            {categories.map((category) => (
              <CategoryItem key={category.id} category={category} />
            ))}
          </ul>
        )}
      </div>

      <CreateCategoryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSuccess={handleCategoryCreated}
      />
    </div>
  );
};
