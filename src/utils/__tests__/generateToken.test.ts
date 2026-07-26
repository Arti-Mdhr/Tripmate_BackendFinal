import jwt from "jsonwebtoken";
import generateToken from "../generateToken";

describe("generateToken", () => {
  it("returns a signed JWT containing the given user id", () => {
    const token = generateToken("user123");

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { id: string };

    expect(decoded.id).toBe("user123");
  });

  it("sets an expiry roughly 7 days in the future", () => {
    const token = generateToken("user123");

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { id: string; iat: number; exp: number };

    const secondsUntilExpiry = decoded.exp - decoded.iat;
    const sevenDaysInSeconds = 7 * 24 * 60 * 60;

    expect(secondsUntilExpiry).toBe(sevenDaysInSeconds);
  });

  it("throws if the token is verified with the wrong secret", () => {
    const token = generateToken("user123");

    expect(() => jwt.verify(token, "wrong-secret")).toThrow();
  });
});
