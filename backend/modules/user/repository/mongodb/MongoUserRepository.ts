import { IUser, UserModel } from "../../model/user.modal.ts";
import { IUserRepository } from "../interfaces/IUserRepository.ts";

export class MongoUserRepository implements IUserRepository {

    async createUser(userData: Partial<IUser>): Promise<IUser> {
        const user = await UserModel.create(userData);

        return user;
    }

    async findById(userId: string): Promise<IUser | null> {
        const user = await UserModel.findById(userId);

        return user;
    }

    async findByEmail(email: string): Promise<IUser | null> {
        const user = await UserModel.findOne({ email });

        return user;
    }

    async findByUsername(username: string): Promise<IUser | null> {
        const user = await UserModel.findOne({ username });

        return user;
    }

    async updateUser(
        userId: string,
        userData: Partial<IUser>
    ): Promise<IUser | null> {

        const user = await UserModel.findByIdAndUpdate(
            userId,
            userData,
            {
                new: true
            }
        );

        return user;
    }

    async deleteUser(userId: string): Promise<boolean> {

        const user = await UserModel.findByIdAndUpdate(
            userId,
            {
                status: "DELETED"
            },
            {
                new: true
            }
        );

        return user !== null;
    }

    async searchUsers(query: string): Promise<IUser[]> {

        const users = await UserModel.find({
            $or: [
                { username: { $regex: query, $options: "i" } },
                { email: { $regex: query, $options: "i" } }
            ]
        });

        return users;
    }
}