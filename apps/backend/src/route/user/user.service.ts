import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ConflictException } from '@nestjs/common';
import { CreateUserDto } from '../auth/dto/create-user.dto';
import { UserDto } from './dto/user-dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}
  async findByEmail(email:string) {
    const result = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    return result;
  }
  async findByName(login: string) {
    const result = await this.prisma.user.findUnique({
      where: {
        name: login,
      },
    });
    if (result) {
      throw new ConflictException('Этот Email уже зарегистрирован');
    }
  }
  // async findByPassword(pass: string) {
  //   const result
  // }
  async create(CreateUserDto: CreateUserDto) {
    const user = await this.prisma.user.create({
      data: CreateUserDto,
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }
  async findAll(email:string) {
    const result = await this.prisma.user.findMany();
    return result;
  }
}
