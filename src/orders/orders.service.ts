import { Injectable } from '@nestjs/common';
import { ProductsService } from '../products/products.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class OrdersService {
  private nextId = 1;

  constructor(
    private readonly usersService: UsersService,
    private readonly productsService: ProductsService,
  ) {}

  create(
    userId: number,
    productId: number,
  ): {
    id: number;
    user: ReturnType<UsersService['findById']>;
    product: ReturnType<ProductsService['findById']>;
  } {
    const user = this.usersService.findById(userId);
    const product = this.productsService.findById(productId);

    return {
      id: this.nextId++,
      user,
      product,
    };
  }
}