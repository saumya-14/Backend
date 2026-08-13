
import mongoose, { Schema, Document, model, Model } from 'mongoose';

export enum ConversationType{
    DIRECT = 'direct',
    GROUP = 'group'
}

export interface IConversation extends Document {
    type: ConversationType;
    participants: mongoose.Types.ObjectId[];
    name?: string;
    avatar?: string;
    createdBy:  mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const convsersationSchema =new Schema<IConversation>({
    type: {
        type: String,
        enum: Object.values(ConversationType),
        required: true,
    },
    participants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    }],
    name: {
        type: String,
    },
    avatar: {
        type: String,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, {
    timestamps: true,
});

export const Conversation: Model<IConversation> = model<IConversation>('Conversation', convsersationSchema);