import { ZodError } from "zod"

export const validate =(schema)=>(req,res,next)=>{
try {
    schema.parse(req.body)
    next()
} catch (error) {
  if(error instanceof ZodError){

   const firstError =error?.issues[0]

   return res.status(400).json({
    success:false,
    message:firstError?.message  || "invalid input",
    field:firstError?.path?.join(""),

  })

  }

  return res.status(500).json({message:"server error"})
}






}