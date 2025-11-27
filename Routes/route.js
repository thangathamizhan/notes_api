import express from 'express';
import { createNotes, deleteNote, editNote, getNotes, getOneNotes } from '../controllers/controller.js';



const route =express.Router()




route.post('/createNote',createNotes)
route.get('/getNotes',getNotes)
route.get('/getOneNotes/:id',getOneNotes)
route.put('/editNote/:id',editNote)
route.delete('/deleteNote/:id',deleteNote)



export default route
