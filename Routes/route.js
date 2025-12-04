import express from 'express';
import { archievedNotes, createNotes, deleteNote, editNote, getArchieved, getNotes, getOneNotes, getPinnedNote, loginUser, pinnedNotes, registerUser, searchNotes, trashedNotes } from '../controllers/controller.js';
import { loginSchema, usersSchema } from '../validation/userValidation.js';
import { validate } from '../authMiddleware/validate.js';
import { verifyToken } from '../authMiddleware/middleware.js';



const route =express.Router()



route.post('/register',validate(usersSchema),registerUser)
route.post('/login',validate(loginSchema),loginUser)
route.post('/createNote',verifyToken,createNotes)
route.get('/getNotes',verifyToken,getNotes)
route.put('/editNote/:id',verifyToken,editNote)
route.delete('/deleteNote/:id',verifyToken,deleteNote)
route.patch('/patch/notes/pin/:id',verifyToken,pinnedNotes)
route.get('/get/PinnedNotes',verifyToken,getPinnedNote)
route.patch('/patch/notes/archieved/:id',verifyToken,archievedNotes)
route.get('/get/notes/archieved',verifyToken,getArchieved)
route.patch('/notes/istrash/:id',verifyToken,trashedNotes)
route.get('/get/notes/search',verifyToken, searchNotes)





export default route

