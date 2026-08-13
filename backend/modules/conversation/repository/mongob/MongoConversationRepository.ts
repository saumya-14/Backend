import {IConversation,Conversation,ConversationType} from "../../model/conversation.model";
import {IConversationRepository} from "../interfaces/IConversationRepository";


export class MongoConversationRepository implements IConversationRepository {

    async createConversation(conversationData: Partial<IConversation>): Promise<IConversation> {
        const conversation = await Conversation.create(conversationData);

        return conversation;
    }

    async findById(conversationId: string): Promise<IConversation | null> {
        const conversation = await Conversation.findById(conversationId);
        return conversation;
    }

    async findByUserId(userId: string): Promise<IConversation[]> {
        const conversations = await Conversation.find({ participants: userId });
        return conversations;
    }

    async findDirectConversation(userId1: string, userId2: string): Promise<IConversation | null> {
        const conversation = await Conversation.findOne({
            type: ConversationType.DIRECT,
            participants: { $all: [userId1, userId2] }
        });
        return conversation;
    }

    async addParticipant(conversationId: string, userId: string): Promise<IConversation | null> {
        const conversation = await Conversation.findByIdAndUpdate(
            conversationId,
            { $addToSet: { participants: userId } },
            { new: true }
        );
        return conversation;
    }

    async removeParticipant(conversationId: string, userId: string): Promise<IConversation | null> {
        const conversation = await Conversation.findByIdAndUpdate(
            conversationId, 
            { $pull: { participants: userId } },
            { new: true }
        );
        return conversation;
    }
    
    async updateConversation(conversationId: string, conversationData: Partial<IConversation>): Promise<IConversation | null> {
        const conversation = await Conversation.findByIdAndUpdate(
            conversationId,
            conversationData,
            { new: true }
        );
        return conversation;
    }

    async deleteConversation(conversationId: string): Promise<boolean> {
        const conversation = await Conversation.findByIdAndDelete(conversationId);
        return conversation !== null;
    }

}