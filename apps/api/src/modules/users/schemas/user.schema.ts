import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument = HydratedDocument<User>;
export type UserPlan = "hobby" | "pro" | "team";

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, select: false })
  passwordHash: string;

  @Prop({ trim: true })
  name?: string;

  @Prop({ enum: ["hobby", "pro", "team"], default: "hobby" })
  plan: UserPlan;

  @Prop({ default: 0 })
  analysisCount: number;
}

export const UserSchema = SchemaFactory.createForClass(User);
