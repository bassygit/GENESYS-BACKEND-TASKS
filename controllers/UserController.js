import { users } from '../data/userData.js';

//to get all users 
export const getAllUsers = (req, res) => {
            res.json({
                        message: "All users retrived successfully",
                        success: true,
                        data: users
            });
}

//to get specific user
export const getUserById = (req, res) => {

            // what we use to find each user 
            const { id } = req.params


            //to find if that users exist
            const user = users.find(user => user.id === parseInt(id.replaceAll('"', '').trim(), 10));

            //conditions if that user does not exist 
            if (!user) {
                        return res.status(404).json({
                                    success: false,
                                    message: "user not found"
                        });
            }

            //if the user exist 
            res.json({
                        success: true,
                        data: user
            });
}

//to update a user
export const updateUser = (req, res) => {

            //user input to check the particular user and what to update
            const { id } = req.params;

            //required fields to update a user 
            const { name, email, password } = req.body;

            // Find if the user exists
            const user = users.find(user => user.id === parseInt(id.replaceAll('"', '').trim(), 10))

            // update user details and assign the value to the user
            if (name) user.name = name;
            if (email) user.email = email;
            if (password) user.password = password;

            //message to show that the user has been updated successfully
            res.json({
                        success: true,
                        message: "user updated successfully"
            });
}

//To delete a user 
export const deleteUser = (req, res) => {

            //user input to check the particular user and what to delete
            const { id } = req.params;

            //to find if that user exist
            const userindex = users.findIndex(user => user.id === parseInt(id.replaceAll('"', '').trim(), 10))

            //conditions if that user does not exist 
            if (userindex === -1) {
                        return res.status(404).json({
                                    success: false,
                                    message: "user not found"
                        });
            }

            //to remove the user from the array of users 
            const deletedUser = users.splice(userindex, 1);

            //message to show if the user has been deleted succesfully
            res.json({
                        success: true,
                        message: "user deleted successfully",
                        // deletedUser 
            })
}
