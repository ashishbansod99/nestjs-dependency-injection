import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from '../logger/logger.service';

interface CreateProductDto {
  name: string;
  price: number;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

@Injectable()
export class ProductsService {
  private readonly products: Product[] = [
    { id: 1, name: 'Keyboard', price: 999 },
    { id: 2, name: 'Mouse', price: 499 },
  ];

  private nextId = 3;

  constructor(private readonly logger: LoggerService) {}

  findAll(): Product[] {
    return this.products;
  }

  findById(id: number): Product {
    const product = this.products.find((item) => item.id === id);

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  create(product: CreateProductDto): Product {
    const newProduct = {
      id: this.nextId++,
      name: product.name,
      price: product.price,
    };

    this.products.push(newProduct);
    this.logger.log(`Product created: ${newProduct.name}`);

    return newProduct;
  }
}