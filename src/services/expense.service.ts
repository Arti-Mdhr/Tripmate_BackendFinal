import Expense from "../models/Expense";

export const createExpense = async (
  data: any
) => {
  return await Expense.create(data);
};

export const getExpensesByTrip = async (
  tripId: string
) => {
  return await Expense.find({ tripId })
    .populate("paidBy", "name email")
    .populate("splitBetween", "name email")
    .sort({ date: -1 });
};

export const getTripTotalExpense = async (
  tripId: string
) => {
  const expenses = await Expense.find({
    tripId,
  });

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return total;
};

interface BalanceEntry {
  userId: string;
  name: string;
  email: string;
  netBalance: number; // positive = is owed money, negative = owes money
}

interface SimplifiedDebt {
  from: { userId: string; name: string };
  to: { userId: string; name: string };
  amount: number;
}

export const getTripBalances = async (
  tripId: string
) => {
  const expenses = await Expense.find({ tripId })
    .populate("paidBy", "name email")
    .populate("splitBetween", "name email");

  // Track net balance per user: how much they're owed minus how much they owe
  const balances = new Map<
    string,
    { name: string; email: string; net: number }
  >();

  const ensureUser = (user: any) => {
    const id = user._id.toString();
    if (!balances.has(id)) {
      balances.set(id, {
        name: user.name,
        email: user.email,
        net: 0,
      });
    }
    return id;
  };

  for (const expense of expenses) {
    const paidByUser = expense.paidBy as any;
    const splitUsers = expense.splitBetween as any[];

    if (!splitUsers || splitUsers.length === 0) continue;

    const paidById = ensureUser(paidByUser);
    const share = expense.amount / splitUsers.length;

    // Payer gets credited the full amount they paid
    balances.get(paidById)!.net += expense.amount;

    // Everyone in the split (including payer, if included) owes their share
    for (const user of splitUsers) {
      const userId = ensureUser(user);
      balances.get(userId)!.net -= share;
    }
  }

  // Simplify into minimal pairwise transactions (greedy settlement)
  const creditors: BalanceEntry[] = [];
  const debtors: BalanceEntry[] = [];

  for (const [userId, data] of balances.entries()) {
    const rounded = Math.round(data.net * 100) / 100;
    if (rounded > 0.01) {
      creditors.push({
        userId,
        name: data.name,
        email: data.email,
        netBalance: rounded,
      });
    } else if (rounded < -0.01) {
      debtors.push({
        userId,
        name: data.name,
        email: data.email,
        netBalance: rounded,
      });
    }
  }

  creditors.sort((a, b) => b.netBalance - a.netBalance);
  debtors.sort((a, b) => a.netBalance - b.netBalance);

  const settlements: SimplifiedDebt[] = [];

  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];

    const amount = Math.min(
      -debtor.netBalance,
      creditor.netBalance
    );

    if (amount > 0.01) {
      settlements.push({
        from: { userId: debtor.userId, name: debtor.name },
        to: { userId: creditor.userId, name: creditor.name },
        amount: Math.round(amount * 100) / 100,
      });
    }

    debtor.netBalance += amount;
    creditor.netBalance -= amount;

    if (Math.abs(debtor.netBalance) < 0.01) i++;
    if (Math.abs(creditor.netBalance) < 0.01) j++;
  }

  const allBalances = Array.from(balances.entries()).map(
    ([userId, data]) => ({
      userId,
      name: data.name,
      email: data.email,
      netBalance: Math.round(data.net * 100) / 100,
    })
  );

  return {
    balances: allBalances,
    settlements,
  };
};