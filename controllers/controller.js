import notes from "../model/notes.js";
import { notesUser } from "../model/user.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'




export const registerUser = async (req, res) => {


    try {
        const { name, email, password } = req.body;

        const existingUser = await notesUser.findOne({ email })


        if (existingUser) {

            return res.status(400).json({ message: "user already exists" })
        }

        const hashPassword = await bcrypt.hash(password, 10)


        const newUser = new notesUser({

            name: name,
            email: email,
            password: hashPassword

        })

        await newUser.save()


        res.status(200).json({ message: "successfully created new user", newUser })
    } catch (error) {
        res.status(500).json({ message: "server error" })
        console.error("error while creating user", error.message)
    }


}

export const createNotes = async (req, res) => {

    try {
        const { title, content } = req.body;
        const { id: userId } = req.user

        console.log("userId", userId);



        console.log("user", userId);

        const note = await notes.create({ title, content, userId })

        res.status(200).json({ message: "successfully created the notes", note })

    } catch (error) {
        console.log("error while creating", error.message)
        res.status(500).json({ message: "server error" })
    }





}


export const getNotes = async (req, res) => {

    try {


        const { email, id: userId } = req.user


        console.log("email:", email, "userId:", userId);

        const allnotes = await notes.find({ userId })

        res.status(200).json({ message: "successfully fetched the data", allnotes })
    } catch (error) {
        console.error("error while get the notes", error.message)
        res.status(500).json({ message: "server error" })
    }
}


export const getOneNotes = async (req, res) => {

    try {
        const { id } = req.params;

        const getone = await notes.findById(id)

        if (!getone) {

            return res.status(404).json({ message: "notes not found" })

        }
        res.status(200).json({ message: "successfully fetched one notes", getone })

    } catch (error) {
        console.error("error while get the onenotes", error.message)
        res.status(500).json({ message: "server error" })
    }


}


export const editNote = async (req, res) => {

    try {
        const { id } = req.params;
        const { title, content } = req.body;


        const { id: userId } = req.user



        const note = await notes.findOne({ _id: id, userId })

        if (!note) {

            return res.status(404).json({ message: "note not found" })
        }
        if (title) note.title = title;
        if (content) note.content = content;

        await note.save()

        res.status(200).json({ message: "succefully edited", note })




    } catch (error) {
        console.log("error while editing", error.message)
    }





}



export const deleteNote = async (req, res) => {


    try {

        const { id } = req.params;

        const { id: userId } = req.user;
        const note = await notes.findOneAndDelete({ _id: id, userId })

        if (!note) {

            return res.status(404).json({ message: "note not found" })
        }

        res.status(200).json({ message: "successfully deleted ", note })
    } catch (error) {
        res.status(500).json({ message: "server error" })
        console.log("error while delete", error.message)
    }
}


export const loginUser = async (req, res) => {


    try {


        const { email, password } = req.body


        const user = await notesUser.findOne({ email })
        console.log(user);


        if (!user) {

            return res.status(404).json({ message: "user does not exit" })
        }

        const isMatch = await bcrypt.compare(password, user.password)


        if (!isMatch) {

            return res.status(409).json({ message: "invalid crendential" })

        }


        const payload = { id: user._id, email: user.email }



        const token = jwt.sign(payload, process.env.JWTSECRETKEY, { expiresIn: "7d" })


        res.status(200).json({ message: "succefully logged user", token })
        console.log(token?.email || "no email ");


    } catch (error) {
        res.status(500).json({ message: "  server error " })
        console.log("error while login", error.message);

    }




}


export const pinnedNotes = async (req, res) => {

    try {

        const { id } = req.params;

        const { ispinned } = req.body;

        const { id: userId } = req.user;


        console.log("id:", id,);
        console.log("userID:", userId);


        const pinned = await notes.findOne({ _id: id, userId })


        if (!pinned) {


            return res.status(404).json({ message: "notes not found" })
        }

        if (ispinned === undefined) {
            return res.status(400).json({ message: "pinned section message is missing" })
        }

        if (pinned.isPinned == true) {

            const pinnedCount = await notes.countDocuments({ userId, isPinned: true })


            if (pinnedCount >= 2) {

                return res.status(400).json({ message: "you can pin only two notes" })


            }

        }
        pinned.isPinned = ispinned;


        await pinned.save()

        res.status(200).json({ message: "this chat is archieved" })


    } catch (error) {

        res.status(500).json({ message: "server error" })
        console.log("error while creating", error.message);

    }






}


export const getPinnedNote = async (req, res) => {



    try {
        const { id: userId } = req.user;



        const pinnedNotes = await notes.find({ userId, isPinned: true })

        if (!pinnedNotes) {

            return res.status(404).json({ message: "pinned notes not found" })

        }

        res.status(200).json({ message: "successfully fetched pinned notes", pinnedNotes })
    } catch (error) {

        res.status(500).json({ message: "server error" })
        console.log("error while getting pinned notes", error.message)
    }
}


export const archievedNotes = async (req, res) => {


    try {
        const { id: userId } = req.user;
        const { id } = req.params;
        const { isArchived } = req.body;


        const archieved = await notes.findOne({ _id: id, userId })



        if (!archieved) {
            return res.status(404).json({ message: "notes not found" })


        }

        if (isArchived == undefined) {

            return res.status(400).json({ message: "archived section is missing" })
        }

        archieved.isArchived = isArchived

        await archieved.save()

        res.status(200).json({ message: "succesfully archived the notes" })

    } catch (error) {
        res.status(500).json({ message: "server error please check the internet connection" })
        console.log("error while archieving chats", error.message)
    }



}


export const getArchieved = async (req, res) => {

    try {

        const { id: userId } = req.user;

        const archievedNotes = await notes.find({ userId, isArchived: true })

        if (!archievedNotes) {
            return res.status(404).json({ message: "notes not found" })
        }

        res.status(200).json({ message: "successfuly fetched the all archieved notes", archievedNotes })

    } catch (error) {

        res.status(500).json({ message: "server error" })
        console.log("error while getArchievednotes", error.message)
    }





}




export const trashedNotes = async (req, res) => {


    try {
        const { id } = req.params;
        const { id: userId } = req.user;
        const { isTrash } = req.body;



        const trashedNotes = await notes.findOne({ _id: id, userId: userId })

        if (!trashedNotes) {

            return res.status(404).json({ message: "notes not found", })

        }

        if (isTrash === undefined) {



            return res.status(400).json({ message: "trash field is  missing" })
        }

        if (isTrash === true) {
            trashedNotes.isTrash = true;
            trashedNotes.isTrashedAt = Date.now()
            trashedNotes.deleteAfter = Date.now() + 15*24*60*60 *1000

        }

        if (isTrash === false) {
            trashedNotes.isTrash = false;
            trashedNotes.isTrashedAt = null
            trashedNotes.deleteAfter = null

        }

        await trashedNotes.save()


        res.status(200).json({ message: isTrash ? "moved to trash" : "restored from trash", data: trashedNotes })








    } catch (error) {

        res.status(500).json({ message: "server error" })
        console.log("error while do soft delete", error.message)
    }







}




export const searchNotes =async(req,res)=>{


try {

   const  {query} =req.query;
   const {id:userId}=req.user;

   console.log("query is ",query);
   
   if(!query){

    return res.status(400).json({message:"search text is missing"})
   }


   const result =await notes.find({userId,$or:[{title:{$regex: query, $options:"i"}},{content:{$regex: query,$options:"i"}}]})

  res.status(200).json({message:"successfull",data:result})
    
} catch (error) {

     res.status(500).json({message:"server error"})
    console.log("error while searching",error.message)
}




}







