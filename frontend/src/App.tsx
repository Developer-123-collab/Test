import { Button } from "@mui/material";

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
    <div style={{ display: "flex", justifyContent: "center" }}>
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
