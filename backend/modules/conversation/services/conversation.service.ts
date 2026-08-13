import mongoose from 'mongoose';
import { CreateConversationDto } from '../dto/create-conversation.dto';
import { IConversation } from '../model/conversation.model';
import { IConversationRepository } from '../repository/interfaces/IConversationRepository';

export class ConversationService {
    constructor(private conversationRepository: IConversationRepository) {}

 async createConversation(
    conversationData: CreateConversationDto
): Promise<IConversation> {

    const participants = conversationData.participants.map(
        (id) => new mongoose.Types.ObjectId(id)
    );

    const createdBy = participants[0];

    return this.conversationRepository.createConversation({
        ...conversationData,
        participants,
        createdBy,
    });
}
    async findById(conversationId: string): Promise<IConversation | null> {
        return this.conversationRepository.findById(conversationId);
    }
  async findByUserId(userId: string): Promise<IConversation[]> {
        return this.conversationRepository.findByUserId(userId);
    }

    async findDirectConversation(userId1: string, userId2: string): Promise<IConversation | null> {
        return this.conversationRepository.findDirectConversation(userId1, userId2);
    }

    async addParticipant(conversationId: string, userId: string): Promise<IConversation | null> {
        return this.conversationRepository.addParticipant(conversationId, userId);
    }

    async removeParticipant(conversationId: string, userId: string): Promise<IConversation | null> {
        return this.conversationRepository.removeParticipant(conversationId, userId);
    }
    async updateConversation(
        conversationId: string,
        conversationData: Partial<IConversation>
    ): Promise<IConversation | null> {
        return this.conversationRepository.updateConversation(conversationId, conversationData);
    }

    async deleteConversation(conversationId: string): Promise<boolean> {
        return this.conversationRepository.deleteConversation(conversationId);
    }

  
}
