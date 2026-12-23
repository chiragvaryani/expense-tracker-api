import { Module } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Expense } from './models/expense.model';
import { ExpensesController } from './expenses.controller';
import { AuthModule } from '../auth/auth.module';
import { AuthGuard } from '../auth/auth.guard';

@Module({
  imports: [
    SequelizeModule.forFeature([Expense]),
    AuthModule,
  ],
  providers: [ExpensesService, AuthGuard],
  controllers: [ExpensesController],
})
export class ExpensesModule {}