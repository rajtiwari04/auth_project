import { verify } from "crypto";
import mongoose from "mongoose";
import { unique } from "next/dist/build/utils";
const userschema = new mongoose.Schema({
    username:{
        type:String,
        required:[true,"please provide us an username"],
        unique:true,
    }, 
    email:{
        type:String,
        required:[true,"please provide us an email "],
        unique:true,
    }, 
    password:{
        type:String,
        required:[true,"please provide an email"],
       
    },
    isverified:{
        type:Boolean,
        default:false,

    },
    isadmin:{
        type:Boolean,
        default:false,

    },
    forgetpasswordtoken:String,
    forgetpasswordtokenexpiry:Date,
    verifytoken:String,
    verifytokenexpiry:Date,

})

const User = mongoose.models.users||mongoose.model("users",userschema)
export default User