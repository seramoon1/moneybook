export type MoneybookType = "IN" | "OUT";

export interface Moneybook {
  /** 가계부 ID */
  mnybk_id: number;

  /** 회원 ID */
  user_id?: number;

  /** 타입: 수입 / 지출 */
  mnybk_type: MoneybookType;

  /** 카테고리 (예: 급여, 식비) */
  mnybk_category: string;

  /** 카테고리 상세 */
  mnybk_ctgry_detl?: string;

  /** 금액 */
  mnybk_amount: number;

  /** 날짜 (YYYY-MM-DD) */
  mnybk_dt: string;

  /** 결제 방식 */
  mnybk_payment?: "CHECK" | "CREDIT" | "TRANSFER";

  /** 비고 */
  mnybk_memo?: string;

  /** 등록일 */
  reg_dt?: string;

  /** 수정일 */
  mod_dt?: string;
}