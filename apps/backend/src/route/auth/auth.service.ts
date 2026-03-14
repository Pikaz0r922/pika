import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto/user.dto';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import { UserService } from '../user/user.service';
import bcrypt from 'bcrypt';
import { JWT_SECRET } from 'env';
export interface JwtPayload {
  id: number;
  name: string;
  role: string;
}
@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private userService: UserService,
    private jwtService: JwtService,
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
    return { ...createUser, password: hashedPassword };
  }
  async login(user: UserDto) {
    const userbd = await this.userService.findByEmail(user.email);
    if (!userbd) {
      throw new ConflictException('email is not registered');
    }
    const hashedPassword = await bcrypt.compare(user.password, userbd.password);
    if (!hashedPassword) {
      throw new UnauthorizedException('wrong password');
    }
    const payload = { id: userbd.id, name: userbd.email, role: userbd.role };
    const accessToken = await this.jwtService.signAsync(payload);
    const refreshToken = await this.jwtService.signAsync(payload, {
      expiresIn: '30d',
    });
    await this.prisma.token.deleteMany({
      where: { userId: userbd.id },
    });
    await this.prisma.token.create({
      data: {
        userId: userbd.id,
        refresh_token: refreshToken,
      },
    });

    return {
      user: { id: userbd.id, name: userbd.email, role: userbd.role },
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }
  async refresh(token: any) {
    if (!token) {
      throw new UnauthorizedException();
    }
    const verifyToken = await this.jwtService.verifyAsync<JwtPayload>(token);
    const tokenFromBd = await this.prisma.token.findUnique({
      where: { refresh_token: token },
    });
    if (!verifyToken || !tokenFromBd) {
      throw new UnauthorizedException();
    }
    const { id, name, role } = verifyToken;
    const accessToken = await this.jwtService.signAsync({ id, name, role });
    const refreshToken = await this.jwtService.signAsync(
      { id, name, role },
      {
        expiresIn: '30d',
      },
    );
    await this.prisma.token.deleteMany({
      where: { userId: tokenFromBd.id },
    });
    await this.prisma.token.create({
      data: {
        userId: tokenFromBd.id,
        refresh_token: refreshToken,
      },
    });
    return { access_token: accessToken, refresh_token: refreshToken };
  }
  async logout(token) {
    if(!token) {
      throw new UnauthorizedException("token undefined");
    }
    const tokenDelete = await this.prisma.token.delete({
      where: {
        refresh_token: token,
      },
    });
    return tokenDelete;
  }
  async findAll() {
    const result = await this.prisma.token.findMany();
    return result;
  }
}
