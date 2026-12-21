import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { installPreloadErrorReload } from "./lib/chunkReload";

installPreloadErrorReload();

createRoot(document.getElementById("root")!).render(<App />);
