import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    avatar?: string;
    bio?: string;
    status: 'ACTIVE' | 'SUSPENDED' | 'BANNED';
    isOnline: boolean;

    createdAt: Date;
    updatedAt: Date;
}

const UserSchema:Schema<IUser> = new Schema<IUser>({
  username: {
            type: String,
            required: true,
            unique: true,
            index: true,
            trim: true,
            minlength: 3,
            maxlength: 30,
        },
 email:{
    type:String,
    required:true,
    unique:true,
    index:true,
    trim:true,
    // match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
  },
 password:{
    type:String,
    required:true,
 },
  avatar: {
            type: String,
            default: null,
        },

        bio: {
            type: String,
            default: "",
            maxlength: 250,
        },

        status: {
            type: String,
            enum: ["ACTIVE", "SUSPENDED", "DELETED"],
            default: "ACTIVE",
        },

        isOnline: {
            type: Boolean,
            default: false,
        },

       
    },
    {
        timestamps: true,
    });

    export const UserModel = mongoose.model<IUser>('User', UserSchema);
