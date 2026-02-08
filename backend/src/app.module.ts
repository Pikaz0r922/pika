import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExpenseModule } from './expense/expense.module';
import { TaskModule } from './task/task.module';

@Module({
  imports: [ExpenseModule, TaskModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
