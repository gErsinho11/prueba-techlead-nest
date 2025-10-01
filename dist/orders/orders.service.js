"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
let OrdersService = class OrdersService {
    constructor() {
        this.shippingRates = { 1: 2000, 2: 2000, 3: 4000, 4: 4000, 5: 6000, 6: 8000 };
        this.freeShippingThreshold = 300000;
        this.discounts = [
            { threshold: 200000, percent: 0.10 },
            { threshold: 100000, percent: 0.05 },
        ];
    }
    computeSubtotal(products) {
        return products.reduce((s, p) => s + p.price * p.quantity, 0);
    }
    computeDiscount(subtotal) {
        for (const d of this.discounts) {
            if (subtotal >= d.threshold) {
                const amount = Math.round(subtotal * d.percent);
                return { percent: d.percent, amount };
            }
        }
        return { percent: 0, amount: 0 };
    }
    computeShipping(estrato, subtotal) {
        var _a;
        if (subtotal >= this.freeShippingThreshold)
            return 0;
        return (_a = this.shippingRates[estrato]) !== null && _a !== void 0 ? _a : 5000;
    }
    calculate(dto) {
        const subtotal = this.computeSubtotal(dto.products);
        const discount = this.computeDiscount(subtotal);
        const shipping = this.computeShipping(dto.estrato, subtotal);
        const total = subtotal - discount.amount + shipping;
        return { subtotal, discount, shipping, total };
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)()
], OrdersService);
//# sourceMappingURL=orders.service.js.map