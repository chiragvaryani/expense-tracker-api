
import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement
} from 'sequelize-typescript';

@Table({
  tableName: 'expenses',
  timestamps: true
})
export class Expense extends Model<Expense> {

  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  declare title: string;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false
  })
  declare amount: number;

  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  declare category: string;
}
