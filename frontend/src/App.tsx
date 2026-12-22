import "./App.css";
import { Button } from "@mui/material";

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
    <div>
      <Button
        onClick={() => {
          console.log("CLICKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKk");
        }}
      >
        Click
      </Button>
    </div>
  );
}

export default App;
