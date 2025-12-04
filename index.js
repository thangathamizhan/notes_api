import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDb from './db.js';
import route from './Routes/route.js';



dotenv.config()

  connectDb()
const app =express()

app.use(express.json())
app.use(cors())

app.use('/api',route)
const PORT =process.env.PORT ||5000

app.listen(PORT,()=>{

   console.log(`server running on http://localhost:${PORT} `);
   

})