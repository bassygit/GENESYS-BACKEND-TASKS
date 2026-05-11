import { users } from '../data/userData.js'

//to register a user 
export const registerUser = (req, res) => {
            const { name, email, password } = req.body;

            //validation 
            if (!name || !email || !password) {
                        return res.status(400).json({
                                    success: false,
                                    message: "all fields are required"
                        });
            };

            //Check if user already exist
            const existingUser = users.find(user => user.email === email);

            //this is the response after checking if user exist 
            if (existingUser) {
                        return res.status(409).json({
                                    success: false,
                                    message: "user already exists"
                        });
            }

            // after registering this will create  a new user 
            const newUser = {
                        id: users.length + 1,
                        name,
                        email,
                        password
            };

            // users.push({
            //             id: users.length + 1,
            //             name,
            //             email,
            //             password
            // });

            //response if the user has been created
            res.status(201).json({
                        success: true,
                        message: "user registered successfully",
                        newUser
            });
}

export const loginUser = (req, res) => {
            const { email, password } = req.body;

            if (!email || !password) {
                        res.status(400).json({
                                    success: false,
                                    message: "email and password required"
                        });
            }

            //check if user exist before login
            const user = users.find(
                        user => user.email === email && user.password === password
            );

            //conditions if the person is not a user
            if (!user) {
                        return res.status(401).json({
                                    success: false,
                                    message: "invalid email or password"
                        });
            }


            //conditions if the person is a user
            res.json({
                        success: true,
                        message: `welcome ${user.name} login successful `,
                        user
            });
};
