import type { Moneybook } from '../types/moneybook';

export const mockMoneybooks: Moneybook[] = [
  {
    id: 1,
    type: 'EXPENSE',
    category: '식비',
    amount: 12000,
    memo: '점심',
    date: '2026-01-29',
  },
  {
    id: 2,
    type: 'INCOME',
    category: '월급',
    amount: 3000000,
    date: '2026-01-25',
  },
];
