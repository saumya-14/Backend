import {UserService} from "../service/user.service";
import { IUser } from "../model/user.modal.ts";

export class UserController {
    constructor(private userService: UserService) {}

    async createUser(userData: Partial<IUser>): Promise<IUser> {
        return this.userService.createUser(userData);
    }

    async findById(userId: string): Promise<IUser | null> {
        return this.userService.findById(userId);
    }

    async findByEmail(email: string): Promise<IUser | null> {
        return this.userService.findByEmail(email);
    }
    async findByUsername(username: string): Promise<IUser | null> {
        return this.userService.findByUsername(username);
    }
    async updateUser(
        userId: string,
        userData: Partial<IUser>
    ): Promise<IUser | null> {
        return this.userService.updateUser(userId, userData);
    }
    async deleteUser(userId: string): Promise<boolean> {
        return this.userService.deleteUser(userId);
    }
    async searchUsers(query: string): Promise<IUser[]> {
        return this.userService.searchUsers(query);
    }
    
}