import type { Moneybook } from "../types/moneybook";

export const moneybookMock: Moneybook[] = [
  {
    mnybk_id: 1,
    mnybk_type: "IN",
    mnybk_category: "급여",
    mnybk_amount: 3000000,
    mnybk_dt: "2026-01-25",
  },
  {
    mnybk_id: 2,
    mnybk_type: "OUT",
    mnybk_category: "식비",
    mnybk_amount: 12000,
    mnybk_dt: "2026-01-29",
  },
  {
    mnybk_id: 3,
    mnybk_type: "OUT",
    mnybk_category: "교통",
    mnybk_amount: 1500,
    mnybk_dt: "2026-01-29",
  },
];
