import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './users.schema';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(name: string, email: string, password: string) {
    const exists = await this.userModel.findOne({ email });

    if (exists) {
      throw new BadRequestException('Email already exists');
    }

    const user = new this.userModel({ name, email, password });
    return user.save();
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }

  async validatePassword(password: string, hashed: string) {
    return bcrypt.compare(password, hashed);
  }
}
