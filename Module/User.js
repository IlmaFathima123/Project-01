import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type : String,
        required : true
    },
    lastName : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    phone : {
        type : String,
        required : true
    },
    isBlocked : {
        type : Boolean,
        default : false
    },
    role : {
        type : String,
        default : "User"
    },
    isVerified : {
        type : Boolean,
        default : false
    },
    image : {
        type : String,
        default : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKqwtVWmc6SXXhBoJXww5rK4fanAomsEza4TJQkkIyMCftmAWNUB3-3sU&s"
    }

})

const User = mongoose.model("User", userSchema)

export default User;