import { Coupon, DiscountType, CreateCouponBody, ApplyCouponBody } from '../types/coupon.types';
import * as couponRepo from '../repositories/couponRepository';

export function createCoupon(body: CreateCouponBody): Coupon {
    const { code, discountType, discountValue, minCartValue, expiryDate, maxDiscount } = body;

    if (!code || !discountType || discountValue == null || minCartValue == null) {
        throw { status: 400, message: 'Missing required fields: code, discountType, discountValue, minCartValue' };
    }

    if (discountType !== DiscountType.FLAT && discountType !== DiscountType.PERCENTAGE) {
        throw { status: 400, message: 'discountType must be either FLAT or PERCENTAGE' };
    }

    if (discountValue <= 0) {
        throw { status: 400, message: 'discountValue should be greater than 0' };
    }
    if (minCartValue < 0) {
        throw { status: 400, message: 'minCartValue cannot be negative' };
    }

    // percentage can't go above 100 obviously
    if (discountType === DiscountType.PERCENTAGE && discountValue > 100) {
        throw { status: 400, message: 'Percentage discount cannot be more than 100' };
    }

    // check if coupon code already taken
    const existing = couponRepo.findByCode(code);
    if (existing) {
        throw { status: 409, message: `Coupon with code '${code}' already exists` };
    }

    const newCoupon: Coupon = {
        id: couponRepo.getNextId(),
        code: code.toUpperCase(),
        discountType: discountType as DiscountType,
        discountValue,
        minCartValue,
        isActive: true
    };

    if (expiryDate) newCoupon.expiryDate = expiryDate;
    if (maxDiscount != null) newCoupon.maxDiscount = maxDiscount;

    couponRepo.saveCoupon(newCoupon);
    return newCoupon;
}

export function listCoupons(): Coupon[] {
    return couponRepo.getAllCoupons();
}

export function applyCoupon(body: ApplyCouponBody) {
    const { code, cartValue } = body;

    if (!code || cartValue == null) {
        throw { status: 400, message: 'code and cartValue are required' };
    }
    if (cartValue < 0) {
        throw { status: 400, message: 'cartValue cannot be negative' };
    }

    const coupon = couponRepo.findByCode(code);
    if (!coupon) {
        throw { status: 404, message: `Coupon '${code}' not found` };
    }
    if (!coupon.isActive) {
        throw { status: 400, message: 'This coupon is no longer active' };
    }

    // check if coupon has expired
    if (coupon.expiryDate) {
        const expiry = new Date(coupon.expiryDate);
        if (new Date() > expiry) {
            throw { status: 400, message: 'This coupon has expired' };
        }
    }

    if (cartValue < coupon.minCartValue) {
        throw { status: 400, message: `Cart value should be at least ₹${coupon.minCartValue}` };
    }

    let discount = 0;
    if (coupon.discountType === DiscountType.FLAT) {
        discount = coupon.discountValue;
    } else {
        discount = (coupon.discountValue / 100) * cartValue;
        // cap the discount if maxDiscount is set
        if (coupon.maxDiscount && discount > coupon.maxDiscount) {
            discount = coupon.maxDiscount;
        }
    }

    // make sure final amount doesn't go below zero
    const finalAmount = Math.max(cartValue - discount, 0);

    return {
        cartValue,
        discount: Math.round(discount * 100) / 100,
        finalAmount: Math.round(finalAmount * 100) / 100,
        message: 'Coupon applied successfully'
    };
}

export function disableCoupon(code: string) {
    if (!code) {
        throw { status: 400, message: 'Coupon code is required' };
    }

    const coupon = couponRepo.findByCode(code);
    if (!coupon) {
        throw { status: 404, message: `Coupon '${code}' not found` };
    }
    if (!coupon.isActive) {
        throw { status: 400, message: 'Coupon is already disabled' };
    }

    coupon.isActive = false;
    couponRepo.updateCoupon(coupon);

    return { message: 'Coupon disabled successfully' };
}
