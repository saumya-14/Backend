import {Router} from 'express';
import {UserController} from '../controller/user.controller.ts';
import { UserService } from '../service/user.service.ts';
import { MongoUserRepository } from '../repository/mongodb/MongoUserRepository.ts';
import { validate } from '../../../middleware/validate.ts';
import { createUserSchema, updateUserSchema } from '../validation/user.validation.ts';

const router = Router();
const userRepository = new MongoUserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

router.post('/users',validate(createUserSchema), async (req, res) => {
    try {
        const userData = req.body;
        const user = await userController.createUser(userData);
        res.status(201).json(user);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.get('/users/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await userController.findById(userId);
        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ error: 'User not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


router.get('/users/email/:email', async (req, res) => {
    try {
        const email = req.params.email; 
        const user = await userController.findByEmail(email);
        if (user) {
            res.status(200).json(user);
        }
        else {
            res.status(404).json({ error: 'User not found' });
        }

    }
    catch (error) { 
        res.status(500).json({ error: 'Internal Server Error' });
    }
}
);

router.get('/users/username/:username', async (req, res) => {
    try {
        const username = req.params.username; 
        const user = await userController.findByUsername(username);
        if (user) {
            res.status(200).json(user);
        }
        else {
            res.status(404).json({ error: 'User not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.put('/users/:id', validate(updateUserSchema), async (req, res) => {
    try {
        const userId = req.params.id as string;
        const userData = req.body;
        const updatedUser = await userController.updateUser(userId, userData);
        if (updatedUser) {
            res.status(200).json(updatedUser);
        } else {
            res.status(404).json({ error: 'User not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.delete('/users/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const deleted = await userController.deleteUser(userId);
        if (deleted) {

            res.status(200).json({ message: 'User deleted successfully' });
        } else {
            res.status(404).json({ error: 'User not found' });
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.get('/users/search/:query', async (req, res) => {
    try {
        const query = req.params.query;
        const users = await userController.searchUsers(query);
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});



export default router;
