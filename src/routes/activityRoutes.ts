import express from "express";


import {

    getActivities,

    getActivity,

    addActivity,
    
    editActivity,

    removeActivity

}

from "../controllers/activityController";



const router =
express.Router();



router.get(
    "/",
    getActivities
);



router.get(
    "/:id",
    getActivity
);



router.post(
    "/",
    addActivity
);

router.put(
    "/:id",
    editActivity
);

router.delete(
    "/:id",
    removeActivity
);


export default router;