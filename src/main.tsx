import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/source-sans-3";
import { App } from "./App";
import { iniciar } from "./conta";
import "./estilos/index.css";

void iniciar();
createRoot(document.getElementById("raiz")!).render(<StrictMode><App /></StrictMode>);
