import { z } from "zod";
import { ConversationType } from "../model/conversation.model.js";

export const createConversationSchema = z
    .object({
        type: z.nativeEnum(ConversationType),

        participants: z
            .array(z.string())
            .min(2, "At least 2 participants are required"),

        name: z
            .string()
            .trim()
            .max(100, "Conversation name cannot exceed 100 characters")
            .optional(),

        avatar: z
            .string()
            .trim()
            .optional(),
    })
    .superRefine((data, ctx) => {
        if (
            data.type === ConversationType.DIRECT &&
            data.participants.length !== 2
        ) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["participants"],
                message:
                    "A direct conversation must have exactly 2 participants",
            });
        }

        if (
            data.type === ConversationType.GROUP &&
            !data.name
        ) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["name"],
                message:
                    "A group conversation must have a name",
            });
        }
    });


   export const updateConversationSchema = z
    .object({
        name: z
            .string()
            .trim()
            .max(100)
            .optional(),

        avatar: z
            .string()
            .trim()
            .optional(),
    })
    .refine(
        (data) => data.name !== undefined || data.avatar !== undefined,
        {
            message: "At least one field must be provided",
        }
    );
