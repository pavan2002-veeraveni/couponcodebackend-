export enum DiscountType {
    FLAT = 'FLAT',
    PERCENTAGE = 'PERCENTAGE'
}

export interface Coupon {
    id: number;
    code: string;
    discountType: DiscountType;
    discountValue: number;
    minCartValue: number;
    isActive: boolean;
    expiryDate?: string;
    maxDiscount?: number; // only relevant for PERCENTAGE type
}

export interface CreateCouponBody {
    code: string;
    discountType: string;
    discountValue: number;
    minCartValue: number;
    expiryDate?: string;
    maxDiscount?: number;
}

export interface ApplyCouponBody {
    code: string;
    cartValue: number;
}