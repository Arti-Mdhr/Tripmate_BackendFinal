import { z } from "zod";
import { Request, Response, NextFunction } from "express";
import { validate } from "../validate.middleware";

const buildRes = () => {
  const res: Partial<Response> = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res as Response;
};

describe("validate middleware", () => {
  const schema = z.object({
    title: z.string().min(1, "Title is required"),
  });

  it("calls next() when the request body matches the schema", () => {
    const req = { body: { title: "Trip to Pokhara" } } as Request;
    const res = buildRes();
    const next = jest.fn() as NextFunction;

    validate(schema)(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });

  it("responds with 400 and does not call next() when the body is invalid", () => {
    const req = { body: { title: "" } } as Request;
    const res = buildRes();
    const next = jest.fn() as NextFunction;

    validate(schema)(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Title is required",
      data: {},
    });
  });

  it("responds with 400 when a required field is missing entirely", () => {
    const req = { body: {} } as Request;
    const res = buildRes();
    const next = jest.fn() as NextFunction;

    validate(schema)(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
  });
});
