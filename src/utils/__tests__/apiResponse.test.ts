import { successResponse, errorResponse } from "../apiResponse";

describe("successResponse", () => {
  it("returns success true with the given message and data", () => {
    const result = successResponse("Trip created", { id: "abc123" });

    expect(result).toEqual({
      success: true,
      message: "Trip created",
      data: { id: "abc123" },
    });
  });

  it("defaults data to an empty object when not provided", () => {
    const result = successResponse("Done");

    expect(result.success).toBe(true);
    expect(result.data).toEqual({});
  });
});

describe("errorResponse", () => {
  it("returns success false with the given message and data", () => {
    const result = errorResponse("Email already exists");

    expect(result).toEqual({
      success: false,
      message: "Email already exists",
      data: {},
    });
  });

  it("carries through custom data when provided", () => {
    const result = errorResponse("Validation failed", { field: "email" });

    expect(result.data).toEqual({ field: "email" });
  });
});
