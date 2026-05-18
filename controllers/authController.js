// import { users } from '../data/userData.js';
import { User } from '../models/userModel.js';
import bcrypt from 'bcrypt';

//using mongodb  structure to register
export const registerUser = async (req, res) => {

            //required fields for user in register
            const { name, email, password } = req.body

            // console.log(req.body);

            //conditions if the fields are empty
            if (!name || !email || !password) {
                        return res.status(400).json({
                                    message: 'Enter all required fields',
                                    success: false
                        });
            }

            //error handling using try and catch
            try {
                        //checking if the account already exist
                        const existingUser = await User.findOne({ email });


                        //conditions if the user exists
                        if (existingUser) {
                                    return res.status(400).json({
                                                success: false,
                                                message: `User with ${email} already exist`
                                    });
                        }

                        // this hashes the password of every user
                        const hashPassword = await bcrypt.hash(password, 10)

                        //as the name implies creating a new user 
                        const newUser = new User({
                                    name,
                                    email,
                                    password: hashPassword
                        });

                        //adding the new user in the database
                        await newUser.save();

                        //message if the user has been created
                        return res.status(201).json({
                                    success: true,
                                    message: 'User Registered Successfully'
                        });

                        //catch error as the name implies if something goes on while creating the user 
            } catch (error) {
                        return res.status(500).json({
                                    success: false,
                                    message: 'Error occured while registering user'
                        });
            }

}
//login User
export const loginUser = async (req, res) => {
            const { email, password } = req.body

            if (!email || !password) {
                        return res.status(400).json({
                                    success: false,
                                    message: 'email and password is required'
                        });
            }

            try {
                        const existingUser = await User.findOne({ email });

                        if (!existingUser) {
                                    return res.status(401).json({
                                                success: false,
                                                message: 'invalid email or password'
                                    });
                        }

                        const correctPassword = await bcrypt.compare(password, existingUser.password);

                        if (!correctPassword) {
                                    return res.status(401).json({
                                                success: false,
                                                message: 'invalid email or password'
                                    });
                        }
                        return res.json({
                                    success: true,
                                    message: 'User logged in successfully'
                        });

            } catch (error) {

                        console.log(error)

                        return res.status(500).json({
                                    success: false,
                                    message: 'something went wrong try again later'
                        });
            }
}















// dummy data example to register a user
// export const registerUser = (req, res) => {
//             const { name, email, password } = req.body;

//             //validation
//             if (!name || !email || !password) {
//                         return res.status(400).json({
//                                     success: false,
//                                     message: "all fields are required"
//                         });
//             };

//             //Check if user already exist
//             const existingUser = users.find(user => user.email === email);

//             //this is the response after checking if user exist
//             if (existingUser) {
//                         return res.status(409).json({
//                                     success: false,
//                                     message: "user already exists"
//                         });
//             }

//             // after registering this will create  a new user
//             const newUser = {
//                         id: users.length + 1,
//                         name,
//                         email,
//                         password
//             };

//             // users.push({
//             //             id: users.length + 1,
//             //             name,
//             //             email,
//             //             password
//             // });

//             //response if the user has been created
//             res.status(201).json({
//                         success: true,
//                         message: "user registered successfully",
//                         newUser
//             });
// }

// export const loginUser = (req, res) => {
//             const { email, password } = req.body;

//             if (!email || !password) {
//                         res.status(400).json({
//                                     success: false,
//                                     message: "email and password required"
//                         });
//             }

//             //check if user exist before login
//             const user = users.find(
//                         user => user.email === email && user.password === password
//             );

//             //conditions if the person is not a user
//             if (!user) {
//                         return res.status(401).json({
//                                     success: false,
//                                     message: "invalid email or password"
//                         });
//             }


//             //conditions if the person is a user
//             res.json({
//                         success: true,
//                         message: `welcome ${user.name} login successful `,
//                         user
//             });
// };
