import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExpenseModule } from './route/expense/expense.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './route/auth/auth.module';
import { UserModule } from './route/user/user.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [ExpenseModule, ConfigModule.forRoot(), AuthModule, UserModule, PrismaModule],
})
export class AppModule {}
