import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateProfileDto } from './dtos/create-profile.dto';
import { CreateUserDto } from './dtos/create-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get()
  async getUsers() {
    return this.userService.getUsers();
  }

  @Post()
  async createUser(@Body() body: CreateUserDto) {
    return this.userService.createUser(body);
  }

  @Post('profile')
  async createProfile(@Body() body: CreateProfileDto) {
    return this.userService.createProfileUser(body);
  }
}
