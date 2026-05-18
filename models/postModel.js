import mongoose from 'mongoose';
import { User } from '../models/userModel.js';

const postschema = new mongoose.Schema({
            user: {
                        type: mongoose.Schema.Types.ObjectId,
                        ref: 'User',
                        required: true
            },
            title: {
                        type: String,
                        required: false

            },
            body: {
                        type: String,
                        required: false
            },
            image: {
                        type: String,
                        required: false
            }
},
            {
                        timestamps: true
            }
);
export const Post = mongoose.model('Post', postschema);