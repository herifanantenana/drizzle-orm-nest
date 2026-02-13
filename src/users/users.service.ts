import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DATABASE_CONNECTION } from '../database/constants';
import * as schema from './schema';
import { users } from './schema';
import { CreateUserDto } from './dtos/craete-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  async getUsers() {
    return this.db.query.users.findMany();
  }

  async createUser(data: CreateUserDto) {
    return this.db.insert(users).values(data).returning();
  }
}
