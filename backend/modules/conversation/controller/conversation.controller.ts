import { IConversation} from '../model/conversation.model';
import { ConversationService } from '../services/conversation.service';
import { CreateConversationDto } from '../dto/create-conversation.dto';
import { updateConversationDto } from '../dto/update-conversation.dto';

export class ConversationController {
    constructor(private conversationService: ConversationService) {}

    async createConversation(conversationData: CreateConversationDto): Promise<IConversation> {
        return this.conversationService.createConversation(conversationData);
    }
    async findById(conversationId: string): Promise<IConversation | null> {
        return this.conversationService.findById(conversationId);
    }
    async findByUserId(userId: string): Promise<IConversation[]> {
        return this.conversationService.findByUserId(userId);
    }
   
    async addParticipant(conversationId: string, userId: string): Promise<IConversation | null> {
        return this.conversationService.addParticipant(conversationId, userId);
    }
    async removeParticipant(conversationId: string, userId: string): Promise<IConversation | null> {
        return this.conversationService.removeParticipant(conversationId, userId);
    }
    async updateConversation(conversationId: string, conversationData: updateConversationDto): Promise<IConversation | null> {
        return this.conversationService.updateConversation(conversationId, conversationData);
    }
    async deleteConversation(conversationId: string): Promise<boolean> {
        return this.conversationService.deleteConversation(conversationId);
    }
}