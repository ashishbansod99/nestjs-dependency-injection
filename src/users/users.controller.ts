import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body('name') name: unknown): unknown {
    if (typeof name !== 'string' || name.trim() === '') {
      throw new BadRequestException('name must be a non-empty string');
    }

    return this.usersService.create(name.trim());
  }
}