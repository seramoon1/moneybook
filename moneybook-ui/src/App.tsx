import { BrowserRouter, Routes, Route } from "react-router-dom";
import MoneybookPage from "./pages/MoneybookPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/moneybook" element={<MoneybookPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
