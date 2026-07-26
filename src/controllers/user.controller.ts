import { Request, Response } from "express";
import User from "../models/User";

export const searchUsersController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const query = req.query.q?.toString() || "";

    const users = await User.find({
      name: {
        $regex: query,
        $options: "i",
      },
    }).select("_id name email");

    res.status(200).json({
      success: true,
      data: users,
    });
  } catch {
    res.status(400).json({
      success: false,
      data: [],
    });
  }
};