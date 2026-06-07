import { Request, Response, NextFunction } from 'express';

// handles all errors thrown from services/controllers
export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    const statusCode = err.status || 500;
    const message = err.message || 'Something went wrong';

    console.error(`[${req.method}] ${req.path} => ${message}`);

    res.status(statusCode).json({ error: message });
}
