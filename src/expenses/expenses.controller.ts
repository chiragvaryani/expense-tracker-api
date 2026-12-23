import { Controller , Get , Post , Delete , Patch, Param, ParseIntPipe ,  Body} from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';


@UseGuards(AuthGuard)
@Controller('expenses')
export class ExpensesController {
    constructor (private expensesService : ExpensesService ){}
    
    
    @Get('')
    getAllExpenses(){
        return this.expensesService.getAllExpenses()
    }

    @Get('/:id')
    getExpenseById(@Param('id',ParseIntPipe) id : number){
        return this.expensesService.getExpenseById(id);
    }

    @Post('')
    createExpense(@Body() data : CreateExpenseDto){
        return this.expensesService.createExpense(data);
    }

    @Patch('/:id')
    updateExpense(@Param('id', ParseIntPipe) id : number , @Body() data : UpdateExpenseDto){
        return this.expensesService.updateExpense(id,data);
    }

    @Delete('/:id')
    deleteExpense(@Param('id', ParseIntPipe) id : number){
        return this.expensesService.deleteExpense(id);
    }
}
