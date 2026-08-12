export interface UserResponseDto {
  id: string;
    username: string;
    email: string;
    avatar?: string;
    bio?: string;
    status: "ACTIVE" | "SUSPENDED" | "DELETED";
    isOnline: boolean;
    createdAt: Date;
    updatedAt: Date;
}