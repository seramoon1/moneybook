import { useState } from "react";
import MoneybookList from "../components/MoneybookList";
import MoneybookForm from "../components/MoneybookForm";
import { moneybookMock } from "../mock/moneybook";
import type{ Moneybook } from "../types/moneybook";
import "../styles/components/layout.css";

function MoneybookPage() {
  const [selected, setSelected] = useState<Moneybook | null>(null);

  return (
    <div className="moneybook-page">
      <header className="moneybook-header">
        <h2>가계부</h2>
        <input type="month" defaultValue="2026-01" />
      </header>

      <div className="moneybook-body">
        <MoneybookList
          list={moneybookMock}
          onSelect={setSelected}
        />
        <MoneybookForm selected={selected} />
      </div>
    </div>
  );
}

export default MoneybookPage;
