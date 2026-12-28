import { BrowserRouter,Navigate, Route, Routes } from "react-router-dom";

import Login from "./components/login/Login";

import "./App.css";

declare global {
  interface Window {
    API_URL: string;
    PORT: number;
  }
}

window.PORT = 80;
window.API_URL = import.meta.env.DEV
  ? `${window.location.origin.replace(/:\d+?$/, "")}:${window.PORT}/api`
  : `${window.location.origin}/api`;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
