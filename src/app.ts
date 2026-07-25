import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import activityTypeRoutes from "./routes/activityTypeRoutes";
import userRoutes from "./routes/userRoutes";
import activityRoutes from "./routes/activityRoutes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("API Sistem Pendaftaran Kegiatan Kampus");
});

app.use("/api/activity-types", activityTypeRoutes);
app.use("/api/users",userRoutes
);
app.use(
    "/api/activities",
    activityRoutes
);

export default app;