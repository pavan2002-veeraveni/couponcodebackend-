import express from 'express';
import cors from 'cors';
import couponRoutes from './routes/couponRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(cors());
app.use(express.json());

// coupon routes
app.use('/coupons', couponRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Coupon Code Engine API' });
});

// this needs to be registered after all routes
app.use(errorHandler);

export default app;
