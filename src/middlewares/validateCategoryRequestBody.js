export async function validateCategoryReqBody(req , res , next) {

    try {
        
        if(!(req.body.name)) {
            throw new Error("Bad Request Error");
        } else {
            next();
        }
    } catch (error) {
        res.status(400).json({
            message : "Bad Request",
            data : [] ,
            success : false
        });
    }
}