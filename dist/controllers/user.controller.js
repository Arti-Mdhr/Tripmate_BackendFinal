"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchUsersController = void 0;
const User_1 = __importDefault(require("../models/User"));
const searchUsersController = async (req, res) => {
    try {
        const query = req.query.q?.toString() || "";
        const users = await User_1.default.find({
            name: {
                $regex: query,
                $options: "i",
            },
        }).select("_id name email");
        res.status(200).json({
            success: true,
            data: users,
        });
    }
    catch {
        res.status(400).json({
            success: false,
            data: [],
        });
    }
};
exports.searchUsersController = searchUsersController;
