import { CreateOrderDto } from './dto/create-order.dto';
export declare class OrdersService {
    private shippingRates;
    private freeShippingThreshold;
    private discounts;
    computeSubtotal(products: {
        price: number;
        quantity: number;
    }[]): number;
    computeDiscount(subtotal: number): {
        percent: number;
        amount: number;
    };
    computeShipping(estrato: number, subtotal: number): any;
    calculate(dto: CreateOrderDto): {
        subtotal: number;
        discount: {
            percent: number;
            amount: number;
        };
        shipping: any;
        total: any;
    };
}
