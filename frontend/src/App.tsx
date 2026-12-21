import { useState } from "react";
import "./App.css";
import axios from "axios";

declare global {
  interface Window {
    API_URL: string;
  }
}

const PORT = 80;

window.API_URL = import.meta.env.DEV
  ? `${window.location.origin.replace(/:\d+?$/, "")}:${PORT}/api`
  : `${window.location.origin}/api`;

function App() {
  const [userName, setUserName] = useState("");

  const handleSave = async () => {
    const status = await axios.post(`${window.API_URL}/test/sample`, {
      name: userName,
    });
    console.log(status);
  };

  return (
    <div>
      <input
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="Name of the user124545454"
      />
      <button type="button" onClick={handleSave}>
        CLICK
      </button>
    </div>
  );
}

export default App;
