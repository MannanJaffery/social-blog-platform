import mongoose from "mongoose";
const connect =async ()=>{
    try {
        await mongoose.connect(process.env.MONGO);
        console.log("connected successfully");
      } catch (error) {
        //throw new Error("connection failed");
        console.error(error);
      }
}

export default connect;

