import type { Moneybook } from "../types/moneybook";
import "../styles/components/card.css";


type Props = {
  list: Moneybook[];
  onSelect: (item: Moneybook) => void;
};

function MoneybookList({ list, onSelect }: Props) {
  return (
    <div className="list-panel">
      {list.map((item) => (
        <div
          key={item.mnybk_id}
          className="card"
          onClick={() => onSelect(item)}
        >
          <div className="card-title">
            {item.mnybk_category}
          </div>
          <div
            className={`card-amount ${
              item.mnybk_type === "OUT" ? "out" : "in"
            }`}
          >
            {(item.mnybk_amount ?? 0).toLocaleString()}원
          </div>
          <div className="card-date">{item.mnybk_dt}</div>
        </div>
      ))}
    </div>
  );
}

export default MoneybookList;
