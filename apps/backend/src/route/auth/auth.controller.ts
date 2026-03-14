import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto/user.dto';
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: CreateUserDto) {
    return this.authService.registration(dto);
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() dto: UserDto, @Res({ passthrough: true }) res) {
    const userData = await this.authService.login(dto);
    res.cookie('refreshToken', userData.refresh_token, {
      maxAge: 30 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });
    return userData;
  }
  @Get('refresh')
  async refresh(@Req() req) {
    const { refreshToken } = req.cookies;
    const userData = await this.authService.refresh(refreshToken);
    return userData;
  }
  @Get('logout')
  async logout(@Req() req, @Res() res) {
    const { refreshToken } = req.cookies;
    const userData = await this.authService.logout(refreshToken);
    res.clearCookie('refreshToken');
    return res.json(userData);
  }
  @UseGuards(AuthGuard)
  @Get('findAll')
  async findAll() {
    return await this.authService.findAll();
  }
}
