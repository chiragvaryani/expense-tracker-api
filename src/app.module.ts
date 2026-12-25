import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { ExpensesModule } from './expenses/expenses.module';
import { UsersModule } from './users/users.module';
import { LoggerMiddleware } from './logger.middleware';

@Module({
  imports: [
  SequelizeModule.forRoot({
  dialect: 'postgres',
  host: 'localhost',
  port: 5433,
  username: 'postgres',
  password: '12345',
  database: 'expense_tracker',
  autoLoadModels: true,
  synchronize: true,
}),
  ExpensesModule,
  UsersModule,
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // No global middleware - allow all routes freely
  }
}
