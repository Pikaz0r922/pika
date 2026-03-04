import { Module } from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { ExpenseController } from './expense.controller';
import { PrismaService } from '../../prisma/prisma.service';
import { UserModule } from '../user/user.module';

@Module({
  controllers: [ExpenseController],
  providers: [ExpenseService, PrismaService],
  imports: [UserModule],
})
export class ExpenseModule {}
