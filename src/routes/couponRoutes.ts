import { Router } from 'express';
import * as couponController from '../controllers/couponController';

const router = Router();

router.post('/', couponController.createCoupon);
router.get('/', couponController.listCoupons);
router.post('/apply', couponController.applyCoupon);
router.patch('/:code/disable', couponController.disableCoupon);

export default router;
