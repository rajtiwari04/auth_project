import mongoose from "mongoose";
export default async function connect(){
    try {
        await mongoose.connect(process.env.MONGO_URL!)
        const connection = mongoose.connection
        connection.on("connected",()=>{
            console.log("connected succeessfully with mongo")
        })
        connection.on("error",(err)=>{
            console.log("mongodb connection error "+err)
            process.exit(1)
        })
    } catch (error) {
        console.log("something is wrong")
    }
}