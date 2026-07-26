import { registerUser, loginUser } from "../auth.service";
import User from "../../models/User";
import { hashPassword, comparePassword } from "../../utils/hashPassword";
import generateToken from "../../utils/generateToken";

jest.mock("../../models/User");
jest.mock("../../utils/hashPassword");
jest.mock("../../utils/generateToken");

describe("registerUser", () => {
  it("throws if a user with that email already exists", async () => {
    (User.findOne as jest.Mock).mockResolvedValue({ email: "di@example.com" });

    await expect(
      registerUser({
        name: "Di",
        email: "di@example.com",
        password: "password123",
      })
    ).rejects.toThrow("Email already exists");
  });

  it("hashes the password, creates the user, and returns a token", async () => {
    (User.findOne as jest.Mock).mockResolvedValue(null);
    (hashPassword as jest.Mock).mockResolvedValue("hashed-password");
    const createdUser = {
      _id: { toString: () => "user123" },
      name: "Di",
      email: "di@example.com",
    };
    (User.create as jest.Mock).mockResolvedValue(createdUser);
    (generateToken as jest.Mock).mockReturnValue("signed-jwt");

    const result = await registerUser({
      name: "Di",
      email: "di@example.com",
      password: "password123",
    });

    expect(hashPassword).toHaveBeenCalledWith("password123");
    expect(User.create).toHaveBeenCalledWith({
      name: "Di",
      email: "di@example.com",
      password: "hashed-password",
    });
    expect(generateToken).toHaveBeenCalledWith("user123");
    expect(result).toEqual({ token: "signed-jwt", user: createdUser });
  });
});

describe("loginUser", () => {
  it("throws if no user exists with the given email", async () => {
    (User.findOne as jest.Mock).mockResolvedValue(null);

    await expect(
      loginUser("nobody@example.com", "password123")
    ).rejects.toThrow("Invalid email or password");
  });

  it("throws if the password does not match", async () => {
    (User.findOne as jest.Mock).mockResolvedValue({
      _id: { toString: () => "user123" },
      password: "hashed-password",
    });
    (comparePassword as jest.Mock).mockResolvedValue(false);

    await expect(
      loginUser("di@example.com", "wrongPassword")
    ).rejects.toThrow("Invalid email or password");
  });

  it("returns a token and the user when credentials are correct", async () => {
    const existingUser = {
      _id: { toString: () => "user123" },
      email: "di@example.com",
      password: "hashed-password",
    };
    (User.findOne as jest.Mock).mockResolvedValue(existingUser);
    (comparePassword as jest.Mock).mockResolvedValue(true);
    (generateToken as jest.Mock).mockReturnValue("signed-jwt");

    const result = await loginUser("di@example.com", "correctPassword");

    expect(comparePassword).toHaveBeenCalledWith(
      "correctPassword",
      "hashed-password"
    );
    expect(generateToken).toHaveBeenCalledWith("user123");
    expect(result).toEqual({ token: "signed-jwt", user: existingUser });
  });
});
