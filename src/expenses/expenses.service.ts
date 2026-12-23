import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Expense } from './models/expense.model';


@Injectable()
export class ExpensesService {
    constructor(@InjectModel(Expense) private expenseModel : typeof Expense){}

    async createExpense(data : any){
        return await this.expenseModel.create(data);
    }

    async getAllExpenses(){
        return await this.expenseModel.findAll();
    }

    async getExpenseById(id : number){
        return await this.expenseModel.findByPk(id);
    }
    

    async updateExpense(id : number , data : any){
        return await this.expenseModel.update(data,{where : {id}});
    }

    async deleteExpense (id : number){
        return await this.expenseModel.destroy({where : {id}})
    }
}
