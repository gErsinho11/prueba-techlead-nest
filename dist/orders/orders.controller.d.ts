import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';
export declare class OrdersController {
    private readonly svc;
    constructor(svc: OrdersService);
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
