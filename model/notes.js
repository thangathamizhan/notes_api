import mongoose from "mongoose";




const notesSchema = new mongoose.Schema({
title:{type:String,required:true},
content:{type:String,required:true},
userId:{type:mongoose.Schema.ObjectId,ref:"notesUser",required:true},
isPinned:{type:Boolean,default:false},
isArchived:{type:Boolean,default:false},
isTrash:{type:Boolean,default:false},
isTrashedAt:{type:Date,default:null},
deleteAfter:{type:Date ,default:null},

},{timestamps:true})


const notes =mongoose.model("notes",notesSchema)


export default notes