import cron from 'node-cron';
import notes from '../model/notes.js';


cron.schedule("*/10 * * * * *",async()=>{

 console.log("cron is started running running")


 await notes.deleteMany({
    isTrash:true,
    deleteAfter:{$lte:Date.now()} 
   
 })


console.log("deleted expired notes")

})