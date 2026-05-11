import { Posts } from '../data/postData.js'

//to get all posts

export const getAllposts = (req, res) => {
            res.json({
                        message: ' All posts retrived successfully',
                        success: 'true',
                        data: Posts
            });
}

//to get all posts by id
export const getPostById = (req, res) => {

            //what we use to find each post
            const { id } = req.params;

            //to find if that post exist
            const post = Posts.find(post => post.id === parseInt(id.replaceAll('"', '').trim(), 10));

            //conditions if the post does not exist
            if (!post) {
                        return res.status(404).json({
                                    message: 'post not found',
                                    success: false
                        });
            }

            //conditions if the post exist 
            res.status(200).json({
                        message: 'post retrived successfully',
                        success: true,
                        data: post
            });

}

//to create a post
export const createPost = (req, res) => {
            const { title, image } = req.body;

            //automatically generate date and time when a post is created
            const DatePosted = ` ${new Date().toDateString()} at ${new Date().toLocaleTimeString()}`;


            //conditions to check if the title and image is empty
            if (!title && !image) {
                        return res.status(400).json({
                                    success: false,
                                    message: 'cannot make an empty post!'
                        });
            }

            // //after making a post this will create a new post
            const newPost = {
                        id: Posts.length + 1,
                        title,
                        image,
                        DatePosted,
                        userId: Posts.length + 1,
            }
            //this saves the post in the array of posts
            Posts.push(newPost);

            //conditions if at least one of the fields was filled
            if (title || image) {
                        return res.status(201).json({
                                    success: true,
                                    message: 'post created successfully',
                                    data: newPost
                        });

            }
}

//to update a post 
export const updatePost = (req, res) => {

            //to find what post to update by id
            const { id } = req.params;

            //fields to update a post
            const { title, image } = req.body;


            //to find if the post exist
            const post = Posts.find(post => post.id === parseInt(id.replaceAll('"', '').trim(), 10));

            //conditions if the post does not exist 
            if (!post) {
                        res.status(400).json({
                                    success: false,
                                    message: 'post does not exist'
                        });
            }

            //this is where you can input whatever you want to update in the post 
            if (title) post.title = title;
            if (image) post.image = image;

            res.json({
                        success: true,
                        message: 'post updated successfully'
            })
}

//to delete a post
export const deletePost = (req, res) => {

            //to find what post to delete by id
            const { id } = req.params;

            //to find if the post exist 
            const PostIndex = Posts.findIndex(post => post.id === parseInt(id.replaceAll('"', '').trim(), 10));

            //conditions if the post does not exist 
            if (PostIndex === -1) {
                        return res.status(404).json({
                                    success: false,
                                    message: 'post not found'
                        });
            }

            //to delete the post from the array of posts
            const deletedPost = Posts.splice(PostIndex, 1);

            //message to show if the post has been deleted successfully
            res.json({
                        success: true,
                        message: 'post deleted successfully'

            });
}