import pool from "../config/database";


export async function getAllUsers(){

    const [rows] = await pool.query(
        `
        SELECT 
        id,
        name,
        email,
        role,
        created_at
        FROM users
        `
    );

    return rows;
}



export async function getUserByEmail(
    email:string
){

    const [rows] = await pool.query(
        `
        SELECT *
        FROM users
        WHERE email=?
        `,
        [email]
    );


    return rows;
}



export async function createUser(
    name:string,
    email:string,
    password:string,
    role:string
){

    const [result] = await pool.query(
        `
        INSERT INTO users
        (
            name,
            email,
            password,
            role
        )
        VALUES (?,?,?,?)
        `,
        [
            name,
            email,
            password,
            role
        ]
    );


    return result;

}