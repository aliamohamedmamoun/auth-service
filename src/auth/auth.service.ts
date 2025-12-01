import { Injectable, UnauthorizedException ,Logger} from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { Response } from 'express';
import { UsersService } from '../users/users.service';
import { User } from 'src/users/users.schema';

@Injectable()
export class AuthService {

  private readonly logger = new Logger(AuthService.name)
  constructor(private readonly usersService: UsersService) {}

  async signUp(name: string, email: string, password: string, res: Response) {
    const user = await this.usersService.create(name, email, password);

    // TODO: move repeated code into util function
    const payload = {
      sub: user._id,
      email: user.email,
      name: user.name,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: '1d', // TODO use env variables
    });
    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // change to true in production
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });
    this.logger.log(`User ${email} created successfully`)
    return { message: 'User created successfully' };
  }

  async login(email: string, password: string, res: Response) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      this.logger.warn(`Login attempt failed email not found: ${email}`)
      throw new UnauthorizedException('Invalid credentials');
    }
    const isValidPassword = await this.usersService.validatePassword(
      password,
      user.password,
    );

    if (!isValidPassword) {
      this.logger.warn(`Login attempt failed invalid password`)
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user._id, email: user.email, name: user.name };

    const token = jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: '1d', // TODO use env variables
    });

    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // change to true in production
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });
    this.logger.log(`User ${email} logged in successfully`)
    return { message: 'Login successful' };
  }

  async logout(res: Response) {
    res.clearCookie('auth_token');
    return { message: 'Logout successful' };
  }
}
