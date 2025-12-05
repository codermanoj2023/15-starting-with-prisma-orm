import { Router } from "express";
import { getUsers, createUser, deleteUser } from "../controllers/user-controller";
const router = Router();

router.get('/users', getUsers);
router.post('/signup', createUser);
router.delete('/users/:id', deleteUser);

export default router;