import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser"
import userRouter from "./Router/UserRouter.js";
import { loginUser } from "./Controller/UserController.js";
import jwt from "jsonwebtoken";
import productRouter from "./Router/ProductRouter.js";
import dotenv from "dotenv";
dotenv.config()


const app = express();

app.use(bodyParser.json())

app.use((req, res, next) => {
    const value = req.headers.authorization;

    if (value != null) {
        const token = value.replace("Bearer ", "");

        jwt.verify(token, process.env.JWT_SECRET , (err, decoded) => {
            if (err) {
                return res.status(401).json({
                    message: "Unauthorized"
                });
            }

            req.user = decoded;
            next();
        });

    } else {
        next();
    }
});



const connectionString = process.env.MONGO_URI

mongoose.connect (connectionString)
.then(()=>{console.log("Database connected")})
.catch(()=>{console.log("Failed to connect")})


app.use("/users",userRouter)
app.use("/products",productRouter)




// GET request for root path
app.get("/", 
    (req,res) => {
        console.log("Someone requested GET req ");
        res.json (
            {
                message : "This is a get request"
            }
        ) 
});


app.listen(3000, () => {
    console.log("Server started ");
});
