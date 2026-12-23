export async function signupMiddleware(req , res , next) {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    if(!(name && email && password)) {
        res.status(400).json({
            message : "Bad Request , request body must contain name , email and password",
            data : null,
            success : false
        });
    } else {
        next();
    }
}

export async function signinMiddleware(req , res , next) {
    const email = req.body.email;
    const password = req.body.password;

    if(!(email && password)) {
        res.status(400).json({
            message : "Bad Request , request body must contain both email and password",
            data : null,
            success : false
        });
    } else {
        next();
    }

   
}