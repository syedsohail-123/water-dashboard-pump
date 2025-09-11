import pkg from "jsonwebtoken";
const { verify }  = pkg;


export async function verifyAuth(req,res,next){
    try {
       const token = req.cookies?.access_token ||
                    req.header("Authorization")?.replace("Bearer ","");
        console.log("Token : ",token);
        try {
            const decoded = await verify(token,process.env.JWT_SECRET_KEY);
            console.log("Decoded: ",decoded);
            req.user = decoded;
            next(); // move to next 
        } catch (error) {
            return res.status(400).json({
                success:false,
                message:"Decoded failed "+error.message,
            })
        } 
    } catch (error) {
        console.log("ErrorIn : ",error)
    return res.status(400).json({
        success:false,
        message:error.message,
        errorIn:"verifyAuth fn"
    })
    }
}