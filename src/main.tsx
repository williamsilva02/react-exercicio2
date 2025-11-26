import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ApplicationRoutes } from "./presentation/shared/application-routes";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <ApplicationRoutes />
    </StrictMode>
);
