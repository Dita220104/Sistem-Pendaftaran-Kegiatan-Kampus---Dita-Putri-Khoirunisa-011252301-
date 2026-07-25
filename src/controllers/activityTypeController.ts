import { Request, Response } from "express";
import * as ActivityTypeModel from "../models/activityTypeModel";

// GET
export async function getAll(req: Request, res: Response) {
  try {
    const data = await ActivityTypeModel.getAllActivityTypes();

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan",
      error,
    });
  }
}

// POST
export async function create(req: Request, res: Response) {
  try {
    const result = await ActivityTypeModel.createActivityType(req.body);

    res.status(201).json({
      message: "Jenis kegiatan berhasil ditambahkan",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan",
      error,
    });
  }
}

// PUT
export async function update(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    const result = await ActivityTypeModel.updateActivityType(
      id,
      req.body
    );

    res.json({
      message: "Jenis kegiatan berhasil diubah",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan",
      error,
    });
  }
}

// DELETE
export async function remove(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    const result = await ActivityTypeModel.deleteActivityType(id);

    res.json({
      message: "Jenis kegiatan berhasil dihapus",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan",
      error,
    });
  }
}