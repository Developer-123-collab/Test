import "./App.css";
import { Button } from "@mui/material";
import axios from "axios";

declare global {
  interface Window {
    API_URL: string;
    PORT: 80;
  }
}

window.API_URL = import.meta.env.DEV
  ? `${window.location.origin.replace(/:\d+?$/, "")}:${window.PORT}/api`
  : `${window.location.origin}/api`;

function App() {
  return (
    <div>
      <Button>Click</Button>
    </div>
  );
}

export default App;
