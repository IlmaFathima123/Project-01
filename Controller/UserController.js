import User from "../Module/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config()


export function createUser(req,res) {

    const passwordHash = bcrypt.hashSync(req.body.password,10)

    const userData = {
        firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            phone: req.body.phone,
            password: passwordHash,
        
    }

    const user = new User(userData)

    user.save().then(
        ()=>{
        res.json({
            message : "User created successfully"
        })
    }
).catch(
    ()=>{
    res.json({
            message : "Failed to create user"
    })
}
)
}

export function loginUser(req,res) {

    const email = req.body.email
    const password = req.body.password

    User.findOne(
        {
            email : email
        }
    ).then(
        (user)=>{
            if(!user) {
                res.status(404).json
                    ({
                    message : "User not found"
                })
            }else{
                const isPasswordCorrect = bcrypt.compareSync(password,user.password)
                if(isPasswordCorrect) {

                    const token = jwt.sign(
                        {
                        email : user.email,
                        firstName : user.firstName,
                        lastName : user.lastName,
                        role : user.role,
                        isBlocked : user.isBlocked,
                        isVerified : user.isVerified,
                        image : user.image
                    },
                    process.env.JWT_SECRET
                )

                    res.json({
                        message : "Login successfully",
                        value: token
                    })

                }else{
                    res.status(403).json({
                        message : "Incorrect password"
                    })
                }
            }

           
        })
}

export function isAdmin(req) {

    if(req.user == null) {
        return false;
    }

    if(req.user.role == "Admin") {
        return true;
    }else{
        return false;
    }
}

