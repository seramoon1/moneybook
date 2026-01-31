import type { Moneybook } from "../types/moneybook";
import "../styles/components/card.css";

interface Props {
  selected: Moneybook | null;
}

function MoneybookForm({ selected }: Props) {
  return (
    <div className="form-panel">
      <h3>{selected ? "내역 수정" : "새 내역 작성"}</h3>

      <input
        placeholder="금액"
        defaultValue={selected?.mnybk_amount ?? ""}
      />
      <input
        placeholder="카테고리"
        defaultValue={selected?.mnybk_category ?? ""}
      />
      <input
        type="date"
        defaultValue={selected?.mnybk_dt ?? ""}
      />

      <button>저장</button>
    </div>
  );
}

export default MoneybookForm;
