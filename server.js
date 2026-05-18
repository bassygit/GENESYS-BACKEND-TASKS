import express from "express";
import dotenv from "dotenv";
import UserRoutes from './routes/userRoute.js';
import authRoutes from './routes/authRoute.js';
import postRoutes from './routes/postRoute.js';
import ConnectDb from "./config/db.js";
dotenv.config()

const app = express();
const PORT = process.env.PORT || 3000;

//importing the db after exporting in dbjs
ConnectDb();


//middleware
app.use(express.json());

//Routes
app.use('/users', UserRoutes);
app.use('/auth', authRoutes);
app.use('/Posts', postRoutes);



app.get("/", (req, res) => {
            res.json({ message: "hello, world!" });
})

app.listen(PORT, () => {
            console.log(`server is running on port ${PORT}`)
});
