import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        unique:true,
        required:true
    },email:{
        type:String,
        required:true,
        lowercase:true
    },password:{
        type:String,
        required:true
    },image:{
        type:String
    }
},{timestamps:true})

export const User = mongoose.models.User || mongoose.model("User",userSchema)