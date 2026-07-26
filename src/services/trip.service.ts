
import Trip from "../models/Trip";

interface CreateTripInput {
  title: string;
  description?: string;
  destination: string;
  startDate: Date;
  endDate: Date;
  budget: number;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  createdBy: string;
}

const generateInviteCode = (): string => {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  let code = "";

  for (let i = 0; i < 6; i++) {
    code += chars.charAt(
      Math.floor(Math.random() * chars.length)
    );
  }

  return code;
};

const createUniqueInviteCode =
  async (): Promise<string> => {
    let code = generateInviteCode();

    let existingTrip =
      await Trip.findOne({
        inviteCode: code,
      });

    while (existingTrip) {
      code = generateInviteCode();

      existingTrip =
        await Trip.findOne({
          inviteCode: code,
        });
    }

    return code;
  };

export const createTrip = async (
  tripData: CreateTripInput
) => {
  const inviteCode =
    await createUniqueInviteCode();

  const trip = await Trip.create({
    ...tripData,
    inviteCode,
    members: [tripData.createdBy],
  });

  return trip;
};

export const getAllTrips = async (
  userId: string
) => {
  return await Trip.find({
    $or: [
      { createdBy: userId },
      { members: userId },
    ],
  })
    .populate("createdBy", "name email")
    .populate("members", "name email");
};

export const getTripById = async (
  id: string
) => {
  return await Trip.findById(id)
    .populate("createdBy", "name email")
    .populate("members", "name email");
};

export const updateTrip = async (
  id: string,
  data: Partial<any>
) => {
  return await Trip.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
    }
  );
};

export const deleteTrip = async (
  id: string
) => {
  return await Trip.findByIdAndDelete(id);
};

export const inviteMember = async (
  tripId: string,
  userId: string
) => {
  return await Trip.findByIdAndUpdate(
    tripId,
    {
      $addToSet: {
        members: userId,
      },
    },
    {
      new: true,
    }
  )
    .populate("members", "name email")
    .populate("createdBy", "name email");
};

export const getInviteCode = async (
  tripId: string
) => {
  const trip = await Trip.findById(
    tripId
  );

  if (!trip) {
    return null;
  }

  return trip.inviteCode;
};

export const joinTripByCode = async (
  inviteCode: string,
  userId: string
) => {
  const trip = await Trip.findOneAndUpdate(
    {
      inviteCode:
        inviteCode.toUpperCase(),
    },
    {
      $addToSet: {
        members: userId,
      },
    },
    {
      new: true,
    }
  )
    .populate("members", "name email")
    .populate("createdBy", "name email");

  return trip;
};
