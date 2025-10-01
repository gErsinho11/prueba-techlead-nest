import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  private shippingRates = { 1:2000, 2:2000, 3:4000, 4:4000, 5:6000, 6:8000 };
  private freeShippingThreshold = 300000;
  private discounts = [
    { threshold: 200000, percent: 0.10 },
    { threshold: 100000, percent: 0.05 },
  ];

  computeSubtotal(products: {price:number, quantity:number}[]) {
    return products.reduce((s, p) => s + p.price * p.quantity, 0);
  }

  computeDiscount(subtotal: number) {
    for (const d of this.discounts) {
      if (subtotal >= d.threshold) {
        const amount = Math.round(subtotal * d.percent);
        return { percent: d.percent, amount };
      }
    }
    return { percent: 0, amount: 0 };
  }

  computeShipping(estrato: number, subtotal: number) {
    if (subtotal >= this.freeShippingThreshold) return 0;
    return this.shippingRates[estrato] ?? 5000;
  }

  calculate(dto: CreateOrderDto) {
    const subtotal = this.computeSubtotal(dto.products);
    const discount = this.computeDiscount(subtotal);
    const shipping = this.computeShipping(dto.estrato, subtotal);
    const total = subtotal - discount.amount + shipping;
    return { subtotal, discount, shipping, total };
  }
}
