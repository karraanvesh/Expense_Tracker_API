export async function validateExpenseReqBody(req , res , next) {
    
    if(!(req.body.name && req.body.amount && req.body.categoryName)) {
        res.status(400).json({
            message : "Bad Request , request body must contain name , amount and categoryName",
            data : null,
            success : false
        });
    } else {
        next();
    }
}