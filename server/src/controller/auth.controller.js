import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";

/**
* @description Register an user and save the data from req.body
* @param req express.Request
* @param req.body Object
* @param req.body.email String
* @param req.body.name String
* @param req.body.password String
*/

export async function register(res,req){
    const{email,name,password} = req.body;

    const isUserAlreadyExists = await userModel.findOne({email});
    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User already exists with this email address",
            errors: [
                {
                    path: "email",
                    msg: "User already exists with this email address"
                }
            ]
        })
    }

    const user = await userModel.create({
        email,
        name,
        passwordHash: await bcrypt.hash(password, 12)
    })
}
