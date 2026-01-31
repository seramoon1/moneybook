import type { Moneybook } from "../types/moneybook";

export function calcSummary(list: Moneybook[]) {
  const income = list
    .filter(v => v.mnybk_type === "IN")
    .reduce((sum, v) => sum + v.mnybk_amount, 0);

  const expense = list
    .filter(v => v.mnybk_type === "OUT")
    .reduce((sum, v) => sum + v.mnybk_amount, 0);

  return {
    income,
    expense,
    balance: income - expense,
  };
}

export function groupByCategory(list: Moneybook[]) {
  return list
    .filter(v => v.mnybk_type === "OUT")
    .reduce<Record<string, number>>((acc, cur) => {
      acc[cur.mnybk_category] =
        (acc[cur.mnybk_category] ?? 0) + cur.mnybk_amount;
      return acc;
    }, {});
}
