"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const User_1 = __importDefault(require("../models/User"));
const hashPassword_1 = require("../utils/hashPassword");
const generateToken_1 = __importDefault(require("../utils/generateToken"));
const registerUser = async ({ name, email, password, }) => {
    const existingUser = await User_1.default.findOne({ email });
    if (existingUser) {
        throw new Error("Email already exists");
    }
    const hashedPassword = await (0, hashPassword_1.hashPassword)(password);
    const user = await User_1.default.create({
        name,
        email,
        password: hashedPassword,
    });
    const token = (0, generateToken_1.default)(user._id.toString());
    return {
        token,
        user,
    };
};
exports.registerUser = registerUser;
const loginUser = async (email, password) => {
    const user = await User_1.default.findOne({ email });
    if (!user) {
        throw new Error("Invalid email or password");
    }
    const isMatch = await (0, hashPassword_1.comparePassword)(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid email or password");
    }
    const token = (0, generateToken_1.default)(user._id.toString());
    return {
        token,
        user,
    };
};
exports.loginUser = loginUser;
