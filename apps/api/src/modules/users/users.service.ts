import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User, UserDocument } from "./schemas/user.schema";

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly userModel: Model<UserDocument>) {}

  create(data: { email: string; passwordHash: string; name?: string }) {
    return this.userModel.create(data);
  }

  findById(id: string) {
    return this.userModel.findById(id).exec();
  }

  /** Includes the normally-hidden passwordHash for auth verification. */
  findByEmailWithSecret(email: string) {
    return this.userModel.findOne({ email }).select("+passwordHash").exec();
  }

  incrementAnalysisCount(id: string) {
    return this.userModel.updateOne({ _id: id }, { $inc: { analysisCount: 1 } }).exec();
  }
}
