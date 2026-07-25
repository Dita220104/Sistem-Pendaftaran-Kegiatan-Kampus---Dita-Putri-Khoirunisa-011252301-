import { Request, Response } from "express";

import {
    getAllActivities,
    getActivityById,
    createActivity,
    updateActivity,
    deleteActivity
}
from "../models/activityModel";



// GET ALL ACTIVITIES
export async function getActivities(
    req: Request,
    res: Response
) {

    try {

        const data = await getAllActivities();

        res.json(data);


    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Gagal mengambil data kegiatan"
        });

    }

}



// GET ACTIVITY BY ID
export async function getActivity(
    req: Request,
    res: Response
) {

    try {

        const id = Number(req.params.id);


        const data =
        await getActivityById(id);


        res.json(data);


    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Gagal mengambil detail kegiatan"
        });

    }

}



// CREATE ACTIVITY
export async function addActivity(
    req: Request,
    res: Response
) {

    try {


        const {
            activity_type_id,
            user_id,
            title,
            description,
            location,
            activity_date,
            quota
        } = req.body;



        if (
            !activity_type_id ||
            !user_id ||
            !title
        ) {

            return res.status(400).json({
                message:
                "Data wajib belum lengkap"
            });

        }



        await createActivity(

            activity_type_id,

            user_id,

            title,

            description,

            location,

            activity_date,

            quota

        );



        res.status(201).json({

            message:
            "Kegiatan berhasil dibuat"

        });



    } catch(error) {


        console.error(error);


        res.status(500).json({

            message:
            "Gagal membuat kegiatan"

        });

    }

}



// UPDATE ACTIVITY
export async function editActivity(
    req: Request,
    res: Response
) {

    try {


        const id =
        Number(req.params.id);



        const {
            title,
            description,
            location,
            activity_date,
            quota,
            status
        } = req.body;



        await updateActivity(

            id,

            title,

            description,

            location,

            activity_date,

            quota,

            status

        );



        res.json({

            message:
            "Kegiatan berhasil diperbarui"

        });



    } catch(error) {


        console.error(error);


        res.status(500).json({

            message:
            "Gagal memperbarui kegiatan"

        });

    }

}



// DELETE ACTIVITY
export async function removeActivity(
    req: Request,
    res: Response
) {

    try {


        const id =
        Number(req.params.id);



        await deleteActivity(id);



        res.json({

            message:
            "Kegiatan berhasil dihapus"

        });



    } catch(error) {


        console.error(error);


        res.status(500).json({

            message:
            "Gagal menghapus kegiatan"

        });

    }

}