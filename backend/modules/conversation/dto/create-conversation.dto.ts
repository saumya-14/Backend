import mongoose from "mongoose";
import {ConversationType} from "../model/conversation.model";

export interface CreateConversationDto {
    type: ConversationType;
    participants: mongoose.Types.ObjectId[];
    name?: string;
    avatar?: string;
}