import pool from "../config/database";


export async function getAllActivities(){

    const [rows] = await pool.query(
        `
        SELECT 
            activities.id,
            activities.title,
            activities.description,
            activities.location,
            activities.activity_date,
            activities.quota,
            activities.status,

            activity_types.name AS activity_type,

            users.name AS creator

        FROM activities

        JOIN activity_types
        ON activities.activity_type_id =
        activity_types.id


        JOIN users
        ON activities.user_id =
        users.id

        ORDER BY activities.id DESC
        `
    );


    return rows;

}



export async function getActivityById(
    id:number
){

    const [rows] = await pool.query(
        `
        SELECT *
        FROM activities
        WHERE id=?
        `,
        [id]
    );


    return rows;

}




export async function createActivity(

    activity_type_id:number,

    user_id:number,

    title:string,

    description:string,

    location:string,

    activity_date:string,

    quota:number

){


    const [result] =
    await pool.query(

        `
        INSERT INTO activities

        (
            activity_type_id,
            user_id,
            title,
            description,
            location,
            activity_date,
            quota
        )

        VALUES (?,?,?,?,?,?,?)

        `,

        [
            activity_type_id,
            user_id,
            title,
            description,
            location,
            activity_date,
            quota
        ]

    );


    return result;

}
export async function updateActivity(

    id:number,

    title:string,

    description:string,

    location:string,

    activity_date:string,

    quota:number,

    status:string

){

    const [result] = await pool.query(

        `
        UPDATE activities

        SET
        title=?,
        description=?,
        location=?,
        activity_date=?,
        quota=?,
        status=?

        WHERE id=?

        `,

        [
            title,
            description,
            location,
            activity_date,
            quota,
            status,
            id
        ]

    );


    return result;

}



export async function deleteActivity(
    id:number
){

    const [result] = await pool.query(

        `
        DELETE FROM activities
        WHERE id=?
        `,

        [id]

    );


    return result;

}