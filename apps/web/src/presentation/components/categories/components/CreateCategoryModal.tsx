import React from 'react';
import { Category } from '@domain/categories/models/category.model.ts';
import { useCreateCategoryModal } from '@presentation/hooks/categories/useCreateCategoryModal.ts';

export interface CreateCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (category: Category) => void;
}

export const CreateCategoryModal: React.FC<CreateCategoryModalProps> = (props) => {
  const {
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
  } = useCreateCategoryModal(props);

  if (!props.isOpen) return null;

  return (
    <dialog className="modal modal-open">
      <div className="modal-box relative">
        <button
          type="button"
          onClick={handleClose}
          className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4"
          aria-label="Close"
        >
          ✕
        </button>

        <h3 className="font-bold text-2xl text-base-content mb-6">
          {t('categories.create_title', {
            defaultValue: isEn ? 'New Category' : 'Nouvelle catégorie',
          })}
        </h3>

        {error && (
          <div className="alert alert-error text-sm mb-4">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">
                {t('categories.label_name', { defaultValue: isEn ? 'Name' : 'Nom' })}
              </span>
            </label>
            <input
              type="text"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isEn ? 'e.g. Groceries, Rent' : 'Ex: Courses, Loyer'}
              className="input input-bordered w-full"
            />
          </div>

          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">
                {t('categories.label_estimated_amount', {
                  defaultValue: isEn ? 'Estimated budget (€)' : 'Montant estimé (€)',
                })}
              </span>
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={estimatedAmount}
              onChange={(e) => setEstimatedAmount(e.target.value)}
              placeholder="0.00"
              className="input input-bordered w-full"
            />
          </div>

          <div className="modal-action">
            <button type="button" onClick={handleClose} className="btn btn-ghost">
              {t('common.cancel', { defaultValue: isEn ? 'Cancel' : 'Annuler' })}
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !name.trim() || !estimatedAmount}
              className="btn btn-primary"
            >
              {isSubmitting && <span className="loading loading-spinner loading-xs"></span>}
              {t('categories.submit_create', { defaultValue: isEn ? 'Create' : 'Créer' })}
            </button>
          </div>
        </form>
      </div>

      <form method="dialog" className="modal-backdrop" onClick={handleClose}>
        <button type="button">close</button>
      </form>
    </dialog>
  );
};
