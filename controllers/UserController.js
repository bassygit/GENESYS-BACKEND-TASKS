import { User } from '../models/userModel.js';
import bcrypt from 'bcrypt'

export const getAllUsers = async (req, res) => {
            const users = await User.find();

            res.json({
                        message: "All users retrived successfully",
                        success: true,
                        data: users || null
            });
}
//to get all users by id
export const getUserById = async (req, res) => {

            const { id } = req.params

            const userid = await User.findOne({ _id: id });

            if (!userid) {
                        return res.status(404).json({
                                    success: false,
                                    message: 'User not found'
                        });
            }
            return res.json({
                        success: true,
                        message: 'User successfully retrived',
                        data: userid
            });
}
//to update users by id
export const updateUser = async (req, res) => {

            const { id } = req.params;

            const { name, email, password, address } = req.body


            const user = await User.findById(id)

            if (!user) {
                        return res.status(404).json({
                                    success: false,
                                    message: 'user not found'
                        });
            }

            //required places to make changes
            if (name) user.name = name;
            if (email) user.email = email;
            if (address) user.address = address;

            //hash the new password if the user is changing it
            if (password) {

                        const hashPassword = await bcrypt.hash(password, 10);
                        user.password = hashPassword;
            }


            await user.save()

            return res.json({
                        success: true,
                        message: 'User Succesfully updated',
                        data: user
            });
}
//to delete user by id 
export const deleteUser = async (req, res) => {

            const { id } = req.params;


            try {
                        const user = await User.findByIdAndDelete(id);

                        if (!user) {
                                    return res.status(404).json({
                                                success: false,
                                                message: 'User Not Found!'
                                    });
                        }
                        return res.status(200).json({
                                    success: true,
                                    message: 'User Deleted Successfully!',
                                    data: user
                        });

            } catch (error) {
                        return res.status(500).json({
                                    success: false,
                                    message: 'Error Occured deleting user try again!',
                                    error: error.message
                        });
            }
}





















// import { users } from '../data/userData.js';
// export const getAllUsers = (req, res) => {
//             res.json({
//                         message: "All users retrived successfully",
//                         success: true,
//                         data: users
//             });
// }
// //to get specific user
// export const getUserById = (req, res) => {

//             // what we use to find each user
//             const { id } = req.params


//             //to find if that users exist
//             const user = users.find(user => user.id === parseInt(id.replaceAll('"', '').trim(), 10));

//             //conditions if that user does not exist
//             if (!user) {
//                         return res.status(404).json({
//                                     success: false,
//                                     message: "user not found"
//                         });
//             }

//             //if the user exist
//             res.json({
//                         success: true,
//                         data: user
//             });
// }

// //to update a user
// export const updateUser = (req, res) => {

//             //user input to check the particular user and what to update
//             const { id } = req.params;

//             //required fields to update a user
//             const { name, email, password } = req.body;

//             // Find if the user exists
//             const user = users.find(user => user.id === parseInt(id.replaceAll('"', '').trim(), 10))

//             // update user details and assign the value to the user
//             if (name) user.name = name;
//             if (email) user.email = email;
//             if (password) user.password = password;

//             //message to show that the user has been updated successfully
//             res.json({
//                         success: true,
//                         message: "user updated successfully"
//             });
// }

// //To delete a user
// export const deleteUser = (req, res) => {

//             //user input to check the particular user and what to delete
//             const { id } = req.params;

//             //to find if that user exist
//             const userindex = users.findIndex(user => user.id === parseInt(id.replaceAll('"', '').trim(), 10))

//             //conditions if that user does not exist
//             if (userindex === -1) {
//                         return res.status(404).json({
//                                     success: false,
//                                     message: "user not found"
//                         });
//             }

//             //to remove the user from the array of users
//             const deletedUser = users.splice(userindex, 1);

//             //message to show if the user has been deleted succesfully
//             res.json({
//                         success: true,
//                         message: "user deleted successfully",
//                         // deletedUser
//             })
// }

