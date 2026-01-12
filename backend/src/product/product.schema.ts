import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Product extends Document {
  @Prop({ required: true })
  title: string;

  @Prop()
  author: string;

  @Prop()
  price: string;

  @Prop()
  imageUrl: string;

  @Prop({ required: true, unique: true })
  sourceUrl: string;

  @Prop({ required: true, unique: true })
  sourceId: string;

  @Prop()
  categorySlug: string;

  @Prop()
  lastScrapedAt: Date;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
