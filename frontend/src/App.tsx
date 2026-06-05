import { BrowserRouter, Routes, Route } from "react-router";
import Auth from "./pages/Auth";
import Dashborad from "./pages/Dashborad";

export function App() {
  return <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<Dashborad/>} />
      </Routes>
    </BrowserRouter>
}

export default App;
