"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const orders_service_1 = require("./orders.service");
describe('OrdersService', () => {
    let svc;
    beforeEach(() => { svc = new orders_service_1.OrdersService(); });
    it('computeSubtotal works', () => {
        const subtotal = svc.computeSubtotal([
            { price: 10000, quantity: 2 },
            { price: 5000, quantity: 1 },
        ]);
        expect(subtotal).toBe(25000);
    });
    it('applies 5% discount at 100000', () => {
        const r = svc.computeDiscount(120000);
        expect(r.percent).toBe(0.05);
        expect(r.amount).toBe(Math.round(120000 * 0.05));
    });
    it('free shipping threshold', () => {
        const s = svc.computeShipping(3, 400000);
        expect(s).toBe(0);
    });
    it('calculate returns total fields', () => {
        const res = svc.calculate({
            products: [{ name: 'A', price: 50000, quantity: 2 }],
            estrato: 4,
        });
        expect(res.subtotal).toBe(100000);
        expect(res.discount.percent).toBe(0.05);
        expect(res.shipping).toBe(4000);
        expect(res.total).toBeGreaterThan(0);
    });
});
//# sourceMappingURL=orders.service.spec.js.map