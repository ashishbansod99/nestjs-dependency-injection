import { Body, Controller, ParseIntPipe, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(
    @Body('userId', ParseIntPipe) userId: number,
    @Body('productId', ParseIntPipe) productId: number,
  ): any {
    return this.ordersService.create(userId, productId);
  }
}