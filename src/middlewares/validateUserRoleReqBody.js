
export async function validateUserRoleBody(req , res , next) {
    try {
        
        if(!(req.body.userId && req.body.roleId)) {

            throw new Error("Bad Request Error");

        } else {
            next();
        }
    } catch (error) {
        res.status(400).json({
            message : "Bad Request",
            data : [],
            success : false
        });
    }
}