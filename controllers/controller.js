import notes from "../model/notes.js";

export const createNotes =async(req,res)=>{

try {
    const {title,content}=req.body;

    const note =await notes.create({title,content})

    res.status(200).json({message:"successfully created the notes",note})

} catch (error) {
    console.log("error while creating",error.message)
    res.status(500).json({message:"server error"})
}





}


export const getNotes =async(req,res)=>{

    try {
        const allnotes =await notes.find()

        res.status(200).json({message:"successfully fetched the data",allnotes})
    } catch (error) {
        console.error("error while get the notes",error.message)
        res.status(500).json({message:"server error"})
    }
}


export const getOneNotes=async(req,res)=>{

try {
    const {id}  =req.params;

    const getone=await notes.findById(id)

    if(!getone){

   return res.status(404).json({message:"notes not found"})

    }
    res.status(200).json({message:"successfully fetched one notes",getone})
    
} catch (error) {
    console.error("error while get the onenotes",error.message)
    res.status(500).json({message:"server error"})
}


}


export const editNote =async(req,res)=>{

     try {
         const{id} =req.params;
         const{title} =req.body;
         const{content}=req.body;

   const note =await notes.findById(id)

   if(!note){

   return res.status(404).json({message:"note not found"})    
   }
   if(title)note.title =title;
   if(content)note.content =content;

   await note.save()

   res.status(200).json({message:"succefully edited",note})
        

        

     } catch (error) {
        console.log("error while editing",error.message)
     }
     




}



export const deleteNote =async(req,res)=>{


    try {
        const {id} =req.params


        const note =await notes.findByIdAndDelete(id)

        if(!note){

            return res.status(404).json({message:"note not found"})
        }

        res.status(200).json({message:"successfully deleted",note})
    } catch (error) {
        res.status(500).json({message:"server error"})
        console.log("error while delete",error.message)
    }
}