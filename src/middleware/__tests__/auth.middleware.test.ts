import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { protect, AuthRequest } from "../auth.middleware";
import User from "../../models/User";

jest.mock("../../models/User");

const buildRes = () => {
  const res: Partial<Response> = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res as Response;
};

describe("protect middleware", () => {
  it("responds with 401 when there is no Authorization header", async () => {
    const req = { headers: {} } as AuthRequest;
    const res = buildRes();
    const next = jest.fn() as NextFunction;

    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Not authorized",
      data: {},
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("responds with 401 when the Authorization header does not start with Bearer", async () => {
    const req = {
      headers: { authorization: "Token abc123" },
    } as AuthRequest;
    const res = buildRes();
    const next = jest.fn() as NextFunction;

    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it("responds with 401 when the token is invalid", async () => {
    const req = {
      headers: { authorization: "Bearer not-a-real-token" },
    } as AuthRequest;
    const res = buildRes();
    const next = jest.fn() as NextFunction;

    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Invalid token",
      data: {},
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("responds with 401 when the token is valid but the user no longer exists", async () => {
    const token = jwt.sign(
      { id: "ghostUser" },
      process.env.JWT_SECRET as string
    );
    const req = {
      headers: { authorization: `Bearer ${token}` },
    } as AuthRequest;
    const res = buildRes();
    const next = jest.fn() as NextFunction;

    (User.findById as jest.Mock).mockReturnValue({
      select: jest.fn().mockResolvedValue(null),
    });

    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "User not found",
      data: {},
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("attaches the user to the request and calls next() when the token is valid", async () => {
    const token = jwt.sign(
      { id: "user123" },
      process.env.JWT_SECRET as string
    );
    const req = {
      headers: { authorization: `Bearer ${token}` },
    } as AuthRequest;
    const res = buildRes();
    const next = jest.fn() as NextFunction;

    const fakeUser = { _id: "user123", name: "Di", email: "di@example.com" };
    (User.findById as jest.Mock).mockReturnValue({
      select: jest.fn().mockResolvedValue(fakeUser),
    });

    await protect(req, res, next);

    expect(req.user).toEqual(fakeUser);
    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });
});
