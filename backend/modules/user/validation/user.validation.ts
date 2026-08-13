import { z } from "zod";

export const createUserSchema = z.object({
    username: z
        .string()
        .min(3, "Username must be at least 3 characters")
        .max(30, "Username cannot exceed 30 characters")
        .trim(),

    email: z
        .string()
        .email("Invalid email address")
        .trim()
        .toLowerCase(),

    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(100, "Password cannot exceed 100 characters"),


});


export const updateUserSchema = z.object({
    username: z
        .string()
        .min(3, "Username must be at least 3 characters")
        .max(30, "Username cannot exceed 30 characters")
        .trim()
        .optional(),

    avatar: z
        .string()
        .url("Avatar must be a valid URL")
        .optional(),
    
    bio: z
        .string()
        .max(160, "Bio cannot exceed 160 characters")
        .optional(),
});    