import { IUser } from "../model/user.modal.ts";
import { IUserRepository } from "../repository/interfaces/IUserRepository.ts";

export class UserService {
    constructor(private userRepository: IUserRepository) {}

    async createUser(userData: Partial<IUser>): Promise<IUser> {
        return this.userRepository.createUser(userData);
    }

    async findById(userId: string): Promise<IUser | null> {
        return this.userRepository.findById(userId);
    }

    async findByEmail(email: string): Promise<IUser | null> {
        return this.userRepository.findByEmail(email);
    }

    async findByUsername(username: string): Promise<IUser | null> {
        return this.userRepository.findByUsername(username);
    }
    async updateUser(
        userId: string,
        userData: Partial<IUser>
    ): Promise<IUser | null> {
        return this.userRepository.updateUser(userId, userData);
    }

    async deleteUser(userId: string): Promise<boolean> {
        return this.userRepository.deleteUser(userId);
    }
    async searchUsers(query: string): Promise<IUser[]> {
        return this.userRepository.searchUsers(query);
    }
    
}