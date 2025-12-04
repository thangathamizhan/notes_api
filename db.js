import mongoose from "mongoose";



const connectDb =async()=>{
try {
    const conn = await mongoose.connect(process.env.MONGO_URI)
      console.log(`mongo connection done ${conn.connection.host}`)
} catch (error) {

   console.log("error while connecting the db",error.message);

      
}








}


export default connectDb 