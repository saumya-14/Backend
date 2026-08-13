import { Router } from "express";

import { ConversationController } from "../controller/conversation.controller.js";
import { ConversationService } from "../services/conversation.service.js";
import { MongoConversationRepository } from "../repository/mongob/MongoConversationRepository.js";
import {validate} from "../../../middleware/validate.js";
import { createConversationSchema, updateConversationSchema } from "../validation/conversation.validation.js";

const conversationrouter = Router();

// Dependency Injection
const conversationRepository =
    new MongoConversationRepository();

const conversationService =
    new ConversationService(conversationRepository);

const conversationController =
    new ConversationController(conversationService);


// ======================================================
// CREATE CONVERSATION
// POST /conversations
// ======================================================

conversationrouter.post("/conversations", validate(createConversationSchema), async (req, res) => {
    try {
        const conversation =
            await conversationController.createConversation(req.body);

        res.status(201).json(conversation);
    } catch (error) {
        console.error("Error creating conversation:", error);

        res.status(500).json({
            error: "Internal Server Error",
               
        });
    }
});


// ======================================================
// GET CONVERSATION BY ID
// GET /conversations/:conversationId
// ======================================================

conversationrouter.get("/conversations/:conversationId", async (req, res) => {
    try {
        const conversation =
            await conversationController.findById(
                req.params.conversationId
            );

        if (!conversation) {
            return res.status(404).json({
                error: "Conversation not found",
            });
        }

        res.status(200).json(conversation);
    } catch (error) {
        console.error("Error fetching conversation:", error);

        res.status(500).json({
            error: "Internal Server Error",
        });
    }
});


// ======================================================
// GET ALL CONVERSATIONS OF A USER
// GET /users/:userId/conversations
// ======================================================

conversationrouter.get("/users/:userId/conversations", async (req, res) => {
    try {
        const conversations =
            await conversationController.findByUserId(
                req.params.userId
            );

        res.status(200).json(conversations);
    } catch (error) {
        console.error("Error fetching user conversations:", error);

        res.status(500).json({
            error: "Internal Server Error",
        });
    }
});


// ======================================================
// ADD PARTICIPANT
// POST /conversations/:conversationId/participants
// ======================================================

conversationrouter.post(
    "/conversations/:conversationId/participants",
    async (req, res) => {
        try {
            const { userId } = req.body;

            const conversation =
                await conversationController.addParticipant(
                    req.params.conversationId,
                    userId
                );

            if (!conversation) {
                return res.status(404).json({
                    error: "Conversation not found",
                });
            }

            res.status(200).json(conversation);
        } catch (error) {
            console.error("Error adding participant:", error);

            res.status(500).json({
                error: "Internal Server Error",
            });
        }
    }
);


// ======================================================
// REMOVE PARTICIPANT
// DELETE /conversations/:conversationId/participants/:userId
// ======================================================

conversationrouter.delete(
    "/conversations/:conversationId/participants/:userId",
    async (req, res) => {
        try {
            const conversation =
                await conversationController.removeParticipant(
                    req.params.conversationId,
                    req.params.userId
                );

            if (!conversation) {
                return res.status(404).json({
                    error: "Conversation not found",
                });
            }

            res.status(200).json(conversation);
        } catch (error) {
            console.error("Error removing participant:", error);

            res.status(500).json({
                error: "Internal Server Error",
            });
        }
    }
);


// ======================================================
// UPDATE CONVERSATION
// PATCH /conversations/:conversationId
// ======================================================

conversationrouter.patch(
    "/conversations/:conversationId",
    validate(updateConversationSchema),
    async (req, res) => {
        try {
            const conversation =
                await conversationController.updateConversation(
                    req.params.conversationId as string,
                    req.body
                );

            if (!conversation) {
                return res.status(404).json({
                    error: "Conversation not found",
                });
            }

            res.status(200).json(conversation);
        } catch (error) {
            console.error("Error updating conversation:", error);

            res.status(500).json({
                error: "Internal Server Error",
            });
        }
    }
);


// ======================================================
// DELETE CONVERSATION
// DELETE /conversations/:conversationId
// ======================================================

conversationrouter.delete(
    "/conversations/:conversationId",
    async (req, res) => {
        try {
            const deleted =
                await conversationController.deleteConversation(
                    req.params.conversationId
                );

            if (!deleted) {
                return res.status(404).json({
                    error: "Conversation not found",
                });
            }

            res.status(200).json({
                message: "Conversation deleted successfully",
            });
        } catch (error) {
            console.error("Error deleting conversation:", error);

            res.status(500).json({
                error: "Internal Server Error",
            });
        }
    }
);


export default conversationrouter;