import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DATABASE_CONNECTION } from '../database/constants';
import { CreateProfileDto } from './dtos/create-profile.dto';
import { CreateUserDto } from './dtos/create-user.dto';
import * as schema from './schema';
import { users } from './schema';

@Injectable()
export class UsersService {
  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  async getUsers() {
    return this.db.query.users.findMany({
      with: {
        posts: {
          columns: { id: true },
          with: {
            user: {
              columns: { id: true },
            },
          },
        },
        profile: true,
      },
    });
  }

  async createUser(data: CreateUserDto) {
    return this.db.insert(users).values(data).returning();
  }

  async createProfileUser(data: CreateProfileDto) {
    return this.db.insert(schema.profile).values(data).returning();
  }
}
