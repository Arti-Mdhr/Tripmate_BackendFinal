import Poll from "../models/Poll";

const MIN_OPTIONS = 2;
const MAX_OPTIONS = 6; // matches Miller's Law cap enforced in the Flutter create sheet

export const createPoll = async (data: any) => {
  const question = typeof data.question === "string" ? data.question.trim() : "";
  if (!question) {
    throw new Error("Question is required");
  }

  const options = Array.isArray(data.options) ? data.options : [];
  const cleanedOptions = options
    .map((o: any) => ({
      text: typeof o?.text === "string" ? o.text.trim() : "",
    }))
    .filter((o: { text: string }) => o.text.length > 0);

  if (cleanedOptions.length < MIN_OPTIONS || cleanedOptions.length > MAX_OPTIONS) {
    throw new Error(`Poll needs between ${MIN_OPTIONS} and ${MAX_OPTIONS} options`);
  }

  if (!data.tripId) {
    throw new Error("tripId is required");
  }

  return await Poll.create({
    tripId: data.tripId,
    question,
    options: cleanedOptions,
    createdBy: data.createdBy,
  });
};

export const getPollById = async (id: string) => {
  return await Poll.findById(id);
};

export const getPollsByTrip = async (tripId: string) => {
  return await Poll.find({ tripId }).sort({ createdAt: -1 });
};

export const votePoll = async (
  pollId: string,
  optionIndex: number,
  userId: string
) => {
  const poll = await Poll.findById(pollId);

  if (!poll) {
    throw new Error("Poll not found");
  }

  if (
    typeof optionIndex !== "number" ||
    !Number.isInteger(optionIndex) ||
    optionIndex < 0 ||
    optionIndex >= poll.options.length
  ) {
    throw new Error("Invalid option selected");
  }

  // Remove any existing vote by this user (supports changing your vote)
  poll.options.forEach((option) => {
    option.votes = option.votes.filter(
      (vote) => vote.toString() !== userId
    );
  });

  poll.options[optionIndex].votes.push(userId as any);

  await poll.save();

  return poll;
};