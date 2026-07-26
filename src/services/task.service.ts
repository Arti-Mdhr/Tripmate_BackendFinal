import Task from "../models/Task";

export const createTask = async (
  data: any
) => {
  return await Task.create(data);
};

export const getTasksByTrip = async (
  tripId: string
) => {
  return await Task.find({ tripId })
    .populate("assignedTo", "name email")
    .sort({ dueDate: 1 });
};
export const updateTask = async (
  id: string,
  data: any
) => {
  return await Task.findByIdAndUpdate(id, data, {
    new: true,
  }).populate("assignedTo", "name email");
};

export const deleteTask = async (id: string) => {
  return await Task.findByIdAndDelete(id);
};

export const setTaskStatus = async (
  id: string,
  status: "Pending" | "Completed"
) => {
  return await Task.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  ).populate("assignedTo", "name email");
};

export const markTaskComplete = async (
  id: string
) => {
  return await Task.findByIdAndUpdate(
    id,
    {
      status: "Completed",
    },
    {
      new: true,
    }
  );
};