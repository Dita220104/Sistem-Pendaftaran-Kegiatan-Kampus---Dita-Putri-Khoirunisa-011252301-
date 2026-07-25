import {Request, Response} from "express";

import {
    getAllUsers,
    createUser
}
from "../models/userModel";



export async function getUsers(
    req:Request,
    res:Response
){

    try{

        const users =
        await getAllUsers();


        res.json(users);


    }catch(error){

        res.status(500)
        .json({
            message:
            "Gagal mengambil user"
        });

    }

}




export async function registerUser(
    req:Request,
    res:Response
){

    try{

        const {
            name,
            email,
            password,
            role
        } = req.body;


        await createUser(
            name,
            email,
            password,
            role
        );


        res.json({
            message:
            "User berhasil dibuat"
        });


    }catch(error){

        res.status(500)
        .json({
            message:
            "Gagal membuat user"
        });

    }

}