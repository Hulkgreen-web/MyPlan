import { CategoryEstimatedAmount } from "../value-objects/category-estimated-amount.vo.ts";
import { CategoryId } from "../value-objects/category-id.vo.ts";
import { CategoryName } from "../value-objects/category-name.vo.ts";

export interface CreateCategoryParams {
    name: string;
    estimatedAmount: number;
}

export class Category {
    constructor(
        private readonly _id: CategoryId,
        private readonly _name: CategoryName,
        private readonly _estimatedAmount: CategoryEstimatedAmount,
    ) {
        Object.freeze(this);
    }

    get id(): string {
        return this._id.value;
    }

    get name(): string {
        return this._name.value;
    }

    get estimatedAmount(): number {
        return this._estimatedAmount.value;
    }

    static create(props: {
        id: string;
        name: string;
        estimatedAmount: number;
    }): Category {
        return new Category(
            new CategoryId(props.id),
            new CategoryName(props.name),
            new CategoryEstimatedAmount(props.estimatedAmount),
        );
    }
}