import {
  createExpense,
  getExpensesByTrip,
  getTripTotalExpense,
  getTripBalances,
} from "../expense.service";
import Expense from "../../models/Expense";

jest.mock("../../models/Expense");

const user = (id: string, name: string) => ({
  _id: id,
  name,
  email: `${name.toLowerCase()}@example.com`,
});

describe("createExpense", () => {
  it("creates an expense with the given data", async () => {
    (Expense.create as jest.Mock).mockResolvedValue({ id: "exp1" });

    const result = await createExpense({ amount: 500, tripId: "trip1" });

    expect(Expense.create).toHaveBeenCalledWith({
      amount: 500,
      tripId: "trip1",
    });
    expect(result).toEqual({ id: "exp1" });
  });
});

describe("getExpensesByTrip", () => {
  it("queries by tripId, populates payer and split members, and sorts by newest date", async () => {
    const sort = jest.fn().mockResolvedValue([{ id: "exp1" }]);
    const populate2 = jest.fn().mockReturnValue({ sort });
    const populate1 = jest.fn().mockReturnValue({ populate: populate2 });
    (Expense.find as jest.Mock).mockReturnValue({ populate: populate1 });

    const result = await getExpensesByTrip("trip1");

    expect(Expense.find).toHaveBeenCalledWith({ tripId: "trip1" });
    expect(populate1).toHaveBeenCalledWith("paidBy", "name email");
    expect(populate2).toHaveBeenCalledWith("splitBetween", "name email");
    expect(sort).toHaveBeenCalledWith({ date: -1 });
    expect(result).toEqual([{ id: "exp1" }]);
  });
});

describe("getTripTotalExpense", () => {
  it("sums the amount field across all expenses for the trip", async () => {
    (Expense.find as jest.Mock).mockResolvedValue([
      { amount: 1000 },
      { amount: 250.5 },
      { amount: 49.5 },
    ]);

    const total = await getTripTotalExpense("trip1");

    expect(total).toBe(1300);
  });

  it("returns 0 when there are no expenses", async () => {
    (Expense.find as jest.Mock).mockResolvedValue([]);

    const total = await getTripTotalExpense("trip1");

    expect(total).toBe(0);
  });
});

describe("getTripBalances", () => {
  const mockFind = (expenses: any[]) => {
    const populate2 = jest.fn().mockResolvedValue(expenses);
    const populate1 = jest.fn().mockReturnValue({ populate: populate2 });
    (Expense.find as jest.Mock).mockReturnValue({ populate: populate1 });
  };

  it("returns no balances or settlements when there are no expenses", async () => {
    mockFind([]);

    const result = await getTripBalances("trip1");

    expect(result.balances).toEqual([]);
    expect(result.settlements).toEqual([]);
  });

  it("splits a single expense evenly and produces one settlement", async () => {
    const alice = user("a1", "Alice");
    const bob = user("b1", "Bob");

    mockFind([
      {
        amount: 1000,
        paidBy: alice,
        splitBetween: [alice, bob],
      },
    ]);

    const result = await getTripBalances("trip1");

    // Alice paid 1000, owes 500 of it -> net +500
    // Bob owes 500 -> net -500
    const aliceBalance = result.balances.find((b) => b.userId === "a1");
    const bobBalance = result.balances.find((b) => b.userId === "b1");

    expect(aliceBalance?.netBalance).toBe(500);
    expect(bobBalance?.netBalance).toBe(-500);

    expect(result.settlements).toEqual([
      {
        from: { userId: "b1", name: "Bob" },
        to: { userId: "a1", name: "Alice" },
        amount: 500,
      },
    ]);
  });

  it("nets out balances across multiple expenses instead of listing every transaction", async () => {
    const alice = user("a1", "Alice");
    const bob = user("b1", "Bob");
    const carol = user("c1", "Carol");

    mockFind([
      // Alice pays 900 for all three -> each owes 300
      { amount: 900, paidBy: alice, splitBetween: [alice, bob, carol] },
      // Bob pays 300 for himself and Carol -> each owes 150
      { amount: 300, paidBy: bob, splitBetween: [bob, carol] },
    ]);

    const result = await getTripBalances("trip1");

    // Alice: paid 900, owes 300 -> net +600
    // Bob: paid 300, owes 300 (from trip 1) + 150 (from trip 2) = 450, credited 300 -> net -150
    // Carol: owes 300 + 150 = 450 -> net -450
    const totalNet = result.balances.reduce((sum, b) => sum + b.netBalance, 0);
    expect(Math.round(totalNet * 100) / 100).toBe(0);

    // The greedy settlement should still fully resolve every debtor and creditor
    const totalSettled = result.settlements.reduce(
      (sum, s) => sum + s.amount,
      0
    );
    const totalOwed = result.balances
      .filter((b) => b.netBalance < 0)
      .reduce((sum, b) => sum + Math.abs(b.netBalance), 0);

    expect(Math.round(totalSettled * 100) / 100).toBe(
      Math.round(totalOwed * 100) / 100
    );
  });

  it("ignores an expense with an empty split list instead of throwing", async () => {
    const alice = user("a1", "Alice");

    mockFind([
      { amount: 500, paidBy: alice, splitBetween: [] },
    ]);

    const result = await getTripBalances("trip1");

    expect(result.balances).toEqual([]);
    expect(result.settlements).toEqual([]);
  });
});
