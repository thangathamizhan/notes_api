import  {  z } from 'zod'



 export const usersSchema =z.object({
    name:z.string().min(3,"name must be atleast contain 3 letters"),
    email:z.string().email("invalid email format"),
    password:z.string().min(6,"password atleast contain six characters")
})






export const loginSchema =z.object({


    email:z.string().email("invalid email format"),
    password:z.string().min(3,"atleast have six  ")
})