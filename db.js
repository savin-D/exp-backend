import mongoose from "mongoose";
const mongo_url="mongodb+srv://d2430712_db_user:Savin@cluster1.b2pc5mg.mongodb.net/"
const mongoconnection=()=>{
    try {
        const connection=mongoose.connect(mongo_url)
        console.log("DATABASE CONNECTED")
    } catch (error) {
        console.log(error)
    }
}
 export default mongoconnection