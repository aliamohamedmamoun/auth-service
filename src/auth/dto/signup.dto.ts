import { IsEmail, IsString,  MinLength } from 'class-validator';
import {ApiProperty} from '@nestjs/swagger';

export class SignupDto {
  @ApiProperty({
    example:'John Doe',
    description:'User name',
    minLength:3,
  })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiProperty({
    example:'john@eaxmaple.com',
    description:'Valid email'
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example:'@Password123',
    description:'Strong Password',
    minLength:8
  })
  @IsString()
  @MinLength(8)
  password: string;
}
