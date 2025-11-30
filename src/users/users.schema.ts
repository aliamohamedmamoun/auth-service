import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcryptjs';

@Schema({ timestamps: true }) // to automatically add timestamps to schema
export class User extends Document {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true, minLength: 8 }) // TODO: Add constrains on password maxLength to for example maxLength: 20
  password: string;

  @Prop({ required: true, minLength: 3 }) // TODO: Add constrains on name maxLength to for example maxLength: 250
  name: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

// Hash password before saving

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});
