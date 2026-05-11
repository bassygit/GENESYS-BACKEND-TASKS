import express from "express";
import { getAllUsers, getUserById, updateUser, deleteUser } from "../controllers/UserController.js";
const UserRoutes = express.Router();
UserRoutes.get('/allUsers', getAllUsers)
UserRoutes.get('/:id', getUserById)
UserRoutes.patch('/update/:id', updateUser)
UserRoutes.delete('/delete/:id', deleteUser)
export default UserRoutes;