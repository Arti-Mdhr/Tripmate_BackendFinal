import { registerSchema, loginSchema } from "../auth.validation";

describe("registerSchema", () => {
  const validInput = {
    name: "Di",
    email: "di@example.com",
    password: "password123",
  };

  it("accepts a valid registration payload", () => {
    const result = registerSchema.safeParse(validInput);

    expect(result.success).toBe(true);
  });

  it("rejects a name shorter than 2 characters", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      name: "D",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      email: "not-an-email",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a password shorter than 6 characters", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      password: "123",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a payload missing required fields", () => {
    const result = registerSchema.safeParse({ email: "di@example.com" });

    expect(result.success).toBe(false);
  });
});

describe("loginSchema", () => {
  it("accepts a valid login payload", () => {
    const result = loginSchema.safeParse({
      email: "di@example.com",
      password: "anything",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "anything",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an empty password", () => {
    const result = loginSchema.safeParse({
      email: "di@example.com",
      password: "",
    });

    expect(result.success).toBe(false);
  });
});
