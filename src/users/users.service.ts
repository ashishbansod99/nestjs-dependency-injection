import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from '../logger/logger.service';

interface User {
  id: number;
  name: string;
}

@Injectable()
export class UsersService {
  private readonly users: User[] = [{ id: 1, name: 'Demo User' }];
  private nextId = 2;

  constructor(private readonly logger: LoggerService) {}

  findById(id: number): User {
    const user = this.users.find((item) => item.id === id);

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  create(name: string): User {
    const user = { id: this.nextId++, name };

    this.users.push(user);
    this.logger.log(`User created: ${user.name}`);

    return user;
  }
}