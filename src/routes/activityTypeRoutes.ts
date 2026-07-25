import { Router } from "express";
import * as ActivityTypeController from "../controllers/activityTypeController";

const router = Router();

router.get("/", ActivityTypeController.getAll);
router.post("/", ActivityTypeController.create);
router.put("/:id", ActivityTypeController.update);
router.delete("/:id", ActivityTypeController.remove);

export default router;