import { hashPassword, comparePassword } from "../hashPassword";

describe("hashPassword", () => {
  it("returns a hash that is different from the plain text password", async () => {
    const hashed = await hashPassword("mySecret123");

    expect(hashed).not.toBe("mySecret123");
    expect(hashed.length).toBeGreaterThan(0);
  });

  it("produces a different hash each time, even for the same password", async () => {
    const first = await hashPassword("mySecret123");
    const second = await hashPassword("mySecret123");

    expect(first).not.toBe(second);
  });
});

describe("comparePassword", () => {
  it("returns true when the plain password matches the hash", async () => {
    const hashed = await hashPassword("correctHorseBattery");

    const result = await comparePassword("correctHorseBattery", hashed);

    expect(result).toBe(true);
  });

  it("returns false when the plain password does not match the hash", async () => {
    const hashed = await hashPassword("correctHorseBattery");

    const result = await comparePassword("wrongPassword", hashed);

    expect(result).toBe(false);
  });
});
