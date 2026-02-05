let sucess = true;

export const checkAuth = (req,res,next)=>{
    if(sucess){
        console.log("auth checked");
        next();
    }
    else{
        console.log("auth failed");
        res.send(400 , () =>{
            message:"failed auth";
        })
    }
    
}