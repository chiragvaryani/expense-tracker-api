import { Module } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Expense } from './models/expense.model';
import { ExpensesController } from './expenses.controller';

@Module({
  imports: [
    SequelizeModule.forFeature([Expense]),
  ],
  providers: [ExpensesService],
  controllers: [ExpensesController],
})
export class ExpensesModule {}