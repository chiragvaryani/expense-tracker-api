import {
  IsNotEmpty,
  IsNumber,
  Min,
  IsString
} from 'class-validator';

export class CreateExpenseDto {

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsNumber()
  @Min(0.01)
  amount: number;

  @IsString()
  @IsNotEmpty()
  category: string;

}