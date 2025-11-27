import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  address: string;
  phonenumber?: string;
  gender?: boolean | null;
  roleId?: string | null;
  positionId?: string | null;
  image?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    address: { type: String, required: true },
    phonenumber: { type: String },
    gender: { type: Boolean, default: null },
    roleId: { type: String, default: null },
    positionId: { type: String, default: null },
    image: { type: String, default: null },
  },
  { timestamps: true, collection: "users" }
);

export default mongoose.model<IUser>("User", userSchema);
