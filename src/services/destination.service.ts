import Destination from "../models/Destination";

export const createDestination = async (
  data: any
) => {
  return await Destination.create(data);
};

export const getDestinations = async () => {
  return await Destination.find();
};

export const getDestinationById = async (
  id: string
) => {
  return await Destination.findById(id);
};

export const updateDestination = async (
  id: string,
  data: any
) => {
  return await Destination.findByIdAndUpdate(
    id,
    data,
    { new: true }
  );
};

export const deleteDestination = async (
  id: string
) => {
  return await Destination.findByIdAndDelete(id);
};

export {};