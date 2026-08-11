import  { IUser }  from "../../model/user.modal.ts";


export interface IUserRepository {
    createUser(userData:Partial<IUser>): Promise<IUser>;
    findById(userId: string): Promise<IUser | null>;

    findByEmail(email: string): Promise<IUser | null>;

    findByUsername(username: string): Promise<IUser | null>;

    updateUser(
        userId: string,
        userData: Partial<IUser>
    ): Promise<IUser | null>;

    deleteUser(userId: string): Promise<boolean>;

    searchUsers(query: string): Promise<IUser[]>;
}