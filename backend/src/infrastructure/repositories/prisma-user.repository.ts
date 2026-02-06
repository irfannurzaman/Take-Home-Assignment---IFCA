import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { IUserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(user: User): Promise<User> {
    const created = await this.prisma.user.create({
      data: {
        username: user.username,
        email: user.email,
        password: user.password!,
      },
    });
    return new User(
      created.id,
      created.username,
      created.email,
      created.password,
      created.createdAt,
    );
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    if (!user) return null;
    return new User(
      user.id,
      user.username,
      user.email,
      user.password,
      user.createdAt,
    );
  }

  async findByUsername(username: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { username },
    });
    if (!user) return null;
    return new User(
      user.id,
      user.username,
      user.email,
      user.password,
      user.createdAt,
    );
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    if (!user) return null;
    return new User(
      user.id,
      user.username,
      user.email,
      user.password,
      user.createdAt,
    );
  }
}
