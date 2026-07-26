import {
  createTrip,
  getAllTrips,
  getTripById,
  updateTrip,
  deleteTrip,
  inviteMember,
  getInviteCode,
  joinTripByCode,
} from "../trip.service";
import Trip from "../../models/Trip";

jest.mock("../../models/Trip");

const baseTripInput = {
  title: "Pokhara Weekend",
  destination: "Pokhara",
  startDate: new Date("2026-08-01"),
  endDate: new Date("2026-08-03"),
  budget: 20000,
  coordinates: { latitude: 28.2096, longitude: 83.9856 },
  createdBy: "user1",
};

describe("createTrip", () => {
  it("generates a 6 character invite code and creates the trip with the creator as a member", async () => {
    (Trip.findOne as jest.Mock).mockResolvedValue(null);
    (Trip.create as jest.Mock).mockResolvedValue({
      ...baseTripInput,
      inviteCode: "AB12CD",
    });

    const result = await createTrip(baseTripInput);

    expect(Trip.create).toHaveBeenCalledWith(
      expect.objectContaining({
        ...baseTripInput,
        members: ["user1"],
        inviteCode: expect.stringMatching(/^[A-Z0-9]{6}$/),
      })
    );
    expect(result).toEqual({ ...baseTripInput, inviteCode: "AB12CD" });
  });

  it("regenerates the invite code if the first one already exists", async () => {
    // First lookup finds a clash, second lookup finds none
    (Trip.findOne as jest.Mock)
      .mockResolvedValueOnce({ inviteCode: "TAKEN1" })
      .mockResolvedValueOnce(null);
    (Trip.create as jest.Mock).mockResolvedValue({ ...baseTripInput });

    await createTrip(baseTripInput);

    expect(Trip.findOne).toHaveBeenCalledTimes(2);
  });
});

describe("getAllTrips", () => {
  it("finds trips where the user is either the creator or a member", async () => {
    const populate2 = jest.fn().mockResolvedValue([{ id: "trip1" }]);
    const populate1 = jest.fn().mockReturnValue({ populate: populate2 });
    (Trip.find as jest.Mock).mockReturnValue({ populate: populate1 });

    const result = await getAllTrips("user1");

    expect(Trip.find).toHaveBeenCalledWith({
      $or: [{ createdBy: "user1" }, { members: "user1" }],
    });
    expect(result).toEqual([{ id: "trip1" }]);
  });
});

describe("getTripById", () => {
  it("looks up the trip by id and populates creator and members", async () => {
    const populate2 = jest.fn().mockResolvedValue({ id: "trip1" });
    const populate1 = jest.fn().mockReturnValue({ populate: populate2 });
    (Trip.findById as jest.Mock).mockReturnValue({ populate: populate1 });

    const result = await getTripById("trip1");

    expect(Trip.findById).toHaveBeenCalledWith("trip1");
    expect(result).toEqual({ id: "trip1" });
  });
});

describe("updateTrip", () => {
  it("updates the trip and returns the new document", async () => {
    (Trip.findByIdAndUpdate as jest.Mock).mockResolvedValue({
      id: "trip1",
      title: "Updated title",
    });

    const result = await updateTrip("trip1", { title: "Updated title" });

    expect(Trip.findByIdAndUpdate).toHaveBeenCalledWith(
      "trip1",
      { title: "Updated title" },
      { new: true }
    );
    expect(result).toEqual({ id: "trip1", title: "Updated title" });
  });
});

describe("deleteTrip", () => {
  it("deletes the trip by id", async () => {
    (Trip.findByIdAndDelete as jest.Mock).mockResolvedValue({ id: "trip1" });

    const result = await deleteTrip("trip1");

    expect(Trip.findByIdAndDelete).toHaveBeenCalledWith("trip1");
    expect(result).toEqual({ id: "trip1" });
  });
});

describe("inviteMember", () => {
  it("adds the user to the trip's members without duplicating an existing member", async () => {
    const populate2 = jest.fn().mockResolvedValue({ id: "trip1" });
    const populate1 = jest.fn().mockReturnValue({ populate: populate2 });
    (Trip.findByIdAndUpdate as jest.Mock).mockReturnValue({
      populate: populate1,
    });

    await inviteMember("trip1", "user2");

    expect(Trip.findByIdAndUpdate).toHaveBeenCalledWith(
      "trip1",
      { $addToSet: { members: "user2" } },
      { new: true }
    );
  });
});

describe("getInviteCode", () => {
  it("returns the invite code for an existing trip", async () => {
    (Trip.findById as jest.Mock).mockResolvedValue({ inviteCode: "AB12CD" });

    const result = await getInviteCode("trip1");

    expect(result).toBe("AB12CD");
  });

  it("returns null when the trip does not exist", async () => {
    (Trip.findById as jest.Mock).mockResolvedValue(null);

    const result = await getInviteCode("missingTrip");

    expect(result).toBeNull();
  });
});

describe("joinTripByCode", () => {
  it("uppercases the invite code before searching", async () => {
    const populate2 = jest.fn().mockResolvedValue({ id: "trip1" });
    const populate1 = jest.fn().mockReturnValue({ populate: populate2 });
    (Trip.findOneAndUpdate as jest.Mock).mockReturnValue({
      populate: populate1,
    });

    await joinTripByCode("ab12cd", "user2");

    expect(Trip.findOneAndUpdate).toHaveBeenCalledWith(
      { inviteCode: "AB12CD" },
      { $addToSet: { members: "user2" } },
      { new: true }
    );
  });

  it("returns null when no trip matches the invite code", async () => {
    const populate2 = jest.fn().mockResolvedValue(null);
    const populate1 = jest.fn().mockReturnValue({ populate: populate2 });
    (Trip.findOneAndUpdate as jest.Mock).mockReturnValue({
      populate: populate1,
    });

    const result = await joinTripByCode("ZZZZZZ", "user2");

    expect(result).toBeNull();
  });
});
