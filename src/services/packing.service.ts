import PackingList from "../models/PackingList";

export const createPackingList = async (data: any) => {
  return await PackingList.create(data);
};

export const getPackingListByTrip = async (tripId: string) => {
  return await PackingList.find({ tripId });
};

export const updatePackingList = async (
  id: string,
  data: any
) => {
  return await PackingList.findByIdAndUpdate(
    id,
    data,
    { new: true }
  );
};

export const deletePackingList = async (id: string) => {
  return await PackingList.findByIdAndDelete(id);
};

export {};