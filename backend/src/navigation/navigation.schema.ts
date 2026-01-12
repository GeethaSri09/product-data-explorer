import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Navigation extends Document {
  @Prop({ required: true, unique: true })
  title: string;

  @Prop({ required: true })
  slug: string;

  @Prop()
  lastScrapedAt: Date;
}

export const NavigationSchema = SchemaFactory.createForClass(Navigation);
