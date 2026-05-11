import express from 'express';
import { getAllposts, getPostById, createPost, updatePost, deletePost } from '../controllers/postController.js';
const postRoutes = express.Router();
postRoutes.get('/allPosts', getAllposts);
postRoutes.get('/:id', getPostById);
postRoutes.post('/create', createPost)
postRoutes.patch('/update/:id', updatePost)
postRoutes.delete('/delete/:id', deletePost)
export default postRoutes;