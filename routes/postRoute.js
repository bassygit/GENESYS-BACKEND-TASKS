import express from 'express';
import { createPost, getAllposts, getPostById, updatePost, deletePost } from '../controllers/postController.js';
const postRoutes = express.Router();
postRoutes.post('/create', createPost)
postRoutes.get('/allPosts', getAllposts);
postRoutes.get('/:id', getPostById);
postRoutes.patch('/update/:id', updatePost)
postRoutes.delete('/delete/:id', deletePost)
export default postRoutes;