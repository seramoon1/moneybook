import { mockMoneybooks } from './mock/moneybook';

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>가계부</h2>

      <ul>
        {mockMoneybooks.map(item => (
          <li key={item.id}>
            [{item.type}] {item.category} - {item.amount.toLocaleString()}원
            {item.memo && ` (${item.memo})`}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
