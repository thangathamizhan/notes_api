import jwt from 'jsonwebtoken';


 export const verifyToken  =async(req,res,next)=>{
try {

    const authHeaders =req.headers.authorization;

    if(!authHeaders){

        return res.status(401).json({message:"no token provided"})
    }

    if(!authHeaders.startsWith("Bearer ")){

        return res.status(401).json({message:"invalid token format"})
    }

    const token =authHeaders.split(" ")[1]

    if(!token){
        return res.status(401).json({message:"token is not found"})
    }

    const decoded =jwt.verify(token,process.env.JWTSECRETKEY)


    req.user =decoded

    next()
    
} catch (error) {

     res.status(401).json({message:"token expired  or invalid"})
    console.log("error veryfing token",error.message);
    
}




}  

