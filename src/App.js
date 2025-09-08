import { Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import TextShare from "./TextShare";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/TextShare" element={<TextShare />} />
    </Routes>
  );
}

export default App;
