import { Injectable, ConflictException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { UserService } from '../user/user.service';
import bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private userService: UserService,
  ) {}
  async registration(user: CreateUserDto) {
    const checkEmail = await this.userService.findByEmail(user.email);
    if (checkEmail) {
      throw new ConflictException('Email in use');
    }
    const hashedPassword = await bcrypt.hash(user.password, 10);
    const createUser = await this.userService.create({
      ...user,
      password: hashedPassword,
    });
    return {...createUser, password: hashedPassword} ;
  }
  async findAll() {
    const result = await this.prisma.user.findMany();
    return result;
  }
}
