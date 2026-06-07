import { Request, Response, NextFunction } from 'express';
import * as couponService from '../services/couponService';

export function createCoupon(req: Request, res: Response, next: NextFunction) {
    try {
        const coupon = couponService.createCoupon(req.body);
        res.status(201).json({ message: 'Coupon created successfully', coupon });
    } catch (err) {
        next(err);
    }
}

export function listCoupons(req: Request, res: Response, next: NextFunction) {
    try {
        const coupons = couponService.listCoupons();
        res.json(coupons);
    } catch (err) {
        next(err);
    }
}

export function applyCoupon(req: Request, res: Response, next: NextFunction) {
    try {
        const result = couponService.applyCoupon(req.body);
        res.json(result);
    } catch (err) {
        next(err);
    }
}

export function disableCoupon(req: Request, res: Response, next: NextFunction) {
    try {
        const code = req.params.code as string;
        const result = couponService.disableCoupon(code);
        res.json(result);
    } catch (err) {
        next(err);
    }
}
