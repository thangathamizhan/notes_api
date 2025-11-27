import mongoose from "mongoose";



const connectDb =async()=>{
try {
    const conn = await mongoose.connect(process.env.MONGO_URI)
      console.log(`mongo connection done ${conn.connection.host}`)
} catch (error) {

    res.status(500).json({message:"server error"})
   console.log("error while connecting the db",error.message);

      
}








}


export default connectDb 