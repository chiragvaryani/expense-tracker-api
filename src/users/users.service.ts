import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../expenses/models/user.model';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {
  constructor(
  @InjectModel(User)
  private userModel: typeof User,

  private jwtService: JwtService,
) {}

  async createUser(data: any) {
    return await this.userModel.create(data);
  }

  async findUserByEmail(email: string) {
    return await this.userModel.findOne({
      where: { email },
    });
  }
  async registerUser(data: any) {

    const existingUser = await this.findUserByEmail(data.email);
    if (existingUser) {
        throw new ConflictException("Email already exist");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await this.createUser({
      ...data,
      password: hashedPassword,
    });

    return {
      message: 'Registration successful',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      },
    };
  }

  async loginUser(data: any) {

  const user = await this.findUserByEmail(data.email);

  if (!user) {
    throw new UnauthorizedException('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(
    data.password,
    user.password
  );

  if (!isMatch) {
    throw new UnauthorizedException('Invalid email or password');
  }
  const token = this.jwtService.sign({
  id: user.id,
  email: user.email,
});
return {    
  message: 'Login successful',
  token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
  },
};
}

}
