import { Post } from '../models/postModel.js';
import { validatePost } from '../validation/postValidation.js';


//get all post
export const getAllposts = async (req, res) => {
            try {
                        const posts = await Post.find().populate('user', 'name email');
                        return res.status(200).json({
                                    success: true,
                                    message: 'Posts Fetched Succesfully',
                                    data: posts
                        });
            } catch (error) {
                        return res.status(500).json({
                                    success: false,
                                    message: "error Failed to fetch post"
                        });
            }
}


//to create post 
export const createPost = async (req, res) => {
            const { error, value } = validatePost(req.body);

            if (error) {
                        return res.status(400).json({
                                    success: false,
                                    errors: error.details.map(e => e.message)
                        });
            }

            try {
                        const newPost = await Post.create(value);
                        return res.status(201).json({
                                    success: true,
                                    data: newPost
                        });

            } catch (error) {

                        if (error.code === 11000) {
                                    return res.status(400).json({
                                                success: false,
                                                message: 'postid already exist'
                                    });
                        }
                        return res.status(500).json({
                                    success: false,
                                    message: 'Error Occoured creating post try again'
                        });
            }
};

//get post by id 
export const getPostById = async (req, res) => {

            try {
                        const post = await Post.findById(req.params.id).populate('user', 'name email');

                        if (!post) {
                                    return res.status(404).json({
                                                success: false,
                                                message: 'post Not Found'
                                    })
                        }
                        return res.status(200).json({
                                    success: true,
                                    data: post
                        });

            } catch (error) {
                        return res.status(500).json({
                                    message: 'Error retriving post. Try again'
                        });
            }
};

//to update post
export const updatePost = async (req, res) => {
            const { error, value } = validatePost(req.body);

            if (error) {
                        return res.status(400).json({
                                    success: false,
                                    errors: error.details.map(e => e.message)
                        });
            }
            try {
                        const updatedPost = await Post.findByIdAndUpdate(req.params.id, value, { new: true });

                        if (!updatedPost) {
                                    return res.status(404).json({
                                                success: false,
                                                message: 'Post Not Found'
                                    });
                        }
                        return res.status(200).json({
                                    success: true,
                                    data: updatedPost
                        });

            } catch (error) {
                        return res.status(500).json({
                                    success: false,
                                    message: 'Error while updating post try again'
                        });
            }
};

// to delete a post
export const deletePost = async (req, res) => {
            const { id } = req.params; // Destructuring keeps your code clean and uniform

            try {
                        const deletedPost = await Post.findByIdAndDelete(id);

                        if (!deletedPost) {
                                    return res.status(404).json({
                                                success: false,
                                                message: 'Post not found'
                                    });
                        }

                        return res.status(200).json({
                                    success: true,
                                    message: 'Post deleted successfully!',
                                    data: deletedPost // Included so your frontend knows exactly what was deleted
                        });
            } catch (err) {
                        return res.status(500).json({
                                    success: false,
                                    message: 'Server error'
                        });
            }
};




























// import { Posts } from '../data/postData.js'

// //to get all posts

// export const getAllposts = (req, res) => {
//             res.json({
//                         message: ' All posts retrived successfully',
//                         success: 'true',
//                         data: Posts
//             });
// }

// //to get all posts by id
// export const getPostById = (req, res) => {

//             //what we use to find each post
//             const { id } = req.params;

//             //to find if that post exist
//             const post = Posts.find(post => post.id === parseInt(id.replaceAll('"', '').trim(), 10));

//             //conditions if the post does not exist
//             if (!post) {
//                         return res.status(404).json({
//                                     message: 'post not found',
//                                     success: false
//                         });
//             }

//             //conditions if the post exist
//             res.status(200).json({
//                         message: 'post retrived successfully',
//                         success: true,
//                         data: post
//             });

// }

// //to create a post
// export const createPost = (req, res) => {
//             const { title, image } = req.body;

//             //automatically generate date and time when a post is created
//             const DatePosted = ` ${new Date().toDateString()} at ${new Date().toLocaleTimeString()}`;


//             //conditions to check if the title and image is empty
//             if (!title && !image) {
//                         return res.status(400).json({
//                                     success: false,
//                                     message: 'cannot make an empty post!'
//                         });
//             }

//             // //after making a post this will create a new post
//             const newPost = {
//                         id: Posts.length + 1,
//                         title,
//                         image,
//                         DatePosted,
//                         userId: Posts.length + 1,
//             }
//             //this saves the post in the array of posts
//             Posts.push(newPost);

//             //conditions if at least one of the fields was filled
//             if (title || image) {
//                         return res.status(201).json({
//                                     success: true,
//                                     message: 'post created successfully',
//                                     data: newPost
//                         });

//             }
// }

// //to update a post
// export const updatePost = (req, res) => {

//             //to find what post to update by id
//             const { id } = req.params;

//             //fields to update a post
//             const { title, image } = req.body;


//             //to find if the post exist
//             const post = Posts.find(post => post.id === parseInt(id.replaceAll('"', '').trim(), 10));

//             //conditions if the post does not exist
//             if (!post) {
//                         res.status(400).json({
//                                     success: false,
//                                     message: 'post does not exist'
//                         });
//             }

//             //this is where you can input whatever you want to update in the post
//             if (title) post.title = title;
//             if (image) post.image = image;

//             res.json({
//                         success: true,
//                         message: 'post updated successfully'
//             })
// }

// //to delete a post
// export const deletePost = (req, res) => {

//             //to find what post to delete by id
//             const { id } = req.params;

//             //to find if the post exist
//             const PostIndex = Posts.findIndex(post => post.id === parseInt(id.replaceAll('"', '').trim(), 10));

//             //conditions if the post does not exist
//             if (PostIndex === -1) {
//                         return res.status(404).json({
//                                     success: false,
//                                     message: 'post not found'
//                         });
//             }

//             //to delete the post from the array of posts
//             const deletedPost = Posts.splice(PostIndex, 1);

//             //message to show if the post has been deleted successfully
//             res.json({
//                         success: true,
//                         message: 'post deleted successfully'

//             });
// }