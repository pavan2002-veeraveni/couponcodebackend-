import fs from 'fs';
import path from 'path';
import { Coupon } from '../types/coupon.types';

const DATA_FILE = path.join(__dirname, '../../data/coupons.json');

function ensureDataFile(): void {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify([]));
    }
}

function readCoupons(): Coupon[] {
    ensureDataFile();
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
}

function writeCoupons(coupons: Coupon[]): void {
    fs.writeFileSync(DATA_FILE, JSON.stringify(coupons, null, 2));
}

export function getAllCoupons(): Coupon[] {
    return readCoupons();
}

export function findByCode(code: string): Coupon | undefined {
    const coupons = readCoupons();
    return coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
}

export function saveCoupon(coupon: Coupon): void {
    const coupons = readCoupons();
    coupons.push(coupon);
    writeCoupons(coupons);
}

export function updateCoupon(updated: Coupon): void {
    let coupons = readCoupons();
    coupons = coupons.map(c => c.id === updated.id ? updated : c);
    writeCoupons(coupons);
}

export function getNextId(): number {
    const coupons = readCoupons();
    if (coupons.length === 0) return 1;
    return Math.max(...coupons.map(c => c.id)) + 1;
}
