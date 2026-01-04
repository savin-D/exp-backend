import mongoose from "mongoose";
const{schema}=mongoose
//imports

const userSchema=new schema(
    {
        name:{
            type:String
        },
        email:
        {
            type:String
        },
        phone:
        {
            type:Number
        }
    }
)
export default mongoose.model("user",userSchema)