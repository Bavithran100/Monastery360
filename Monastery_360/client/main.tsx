import "./global.css";
import { createRoot, Root } from "react-dom/client";
import App from "./App";

const container = document.getElementById("root")!;
const w = window as unknown as { __m360_root?: Root };

const root = w.__m360_root ?? createRoot(container);
w.__m360_root = root;
root.render(<App />);
