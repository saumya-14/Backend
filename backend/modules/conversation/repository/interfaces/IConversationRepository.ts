import {IConversation} from "../../model/conversation.model";

export interface IConversationRepository {
    createConversation(conversationData: Partial<IConversation>): Promise<IConversation>;
    findById(conversationId: string): Promise<IConversation | null>;
    findByUserId(userId: string): Promise<IConversation[]>;
    findDirectConversation(userId1: string, userId2: string): Promise<IConversation | null>;
    addParticipant(conversationId: string, userId: string): Promise<IConversation | null>;
    removeParticipant(conversationId: string, userId: string): Promise<IConversation | null>;
    updateConversation(conversationId: string, conversationData: Partial<IConversation>): Promise<IConversation | null>;
    deleteConversation(conversationId: string): Promise<boolean>;

}



