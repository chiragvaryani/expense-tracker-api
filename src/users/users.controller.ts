import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor ( private userService : UsersService){}

    @Post('/register')
    register(@Body() data : any){
        return this.userService.registerUser(data);
    }
    @Post('login')
    login(@Body() data: any) {
        return this.userService.loginUser(data);
    }
}
