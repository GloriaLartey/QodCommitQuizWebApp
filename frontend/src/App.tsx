import "tailwindcss";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import SelectQuiz from "./Pages/SelectQuiz";
import HtmlQuiz from "./Pages/HtmlQuiz";
import QRCodePage from "./Pages/QRCodePage";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/SelectQuiz" element={<SelectQuiz />} />
          <Route path="/HtmlQuiz" element={<HtmlQuiz />} />
          <Route path="/qr/:quiz" element={<QRCodePage />} />
        </Routes>
      </BrowserRouter>
      {/* <Header /> */}
    </div>
  );
}

export default App;
