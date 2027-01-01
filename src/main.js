import "./styles/fonts.css";
import "./styles/theme.css";
import "./styles/modals.css";
import "./styles/sciCalc.css";
import "./styles/tokens.css";

import { hydrateGlobalState } from "./core/state.js";
import { initRouter, registerModule, navigate } from "./core/router.js";
import { createViewportHost } from "./cad/viewportHost.js";
import { createPipeDbModal } from "./ui/pipeDbModal.js";
import { createSciCalc } from "./ui/sciCalc.js";
import { createHelpModal } from "./ui/helpModal.js";
import { createSettingsModal } from "./ui/settingsModal.js";
import { createProjectsModal } from "./ui/projectsModal.js";

import { homeScreenModule } from "./tools/homeScreen.js";
import { wStypeModule } from "./tools/wStypeTool.js";
import { wElbowModule } from "./tools/wElbowTool.js";

async function boot() {
  await hydrateGlobalState();

  const appRoot = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");

  // Єдиний спільний 3D CAD Host (EXACTLY ONE WebGLRenderer на весь додаток)
  const viewportHost = createViewportHost();
  const pipeDbModal = createPipeDbModal(modalRoot);
  const sciCalc = createSciCalc(modalRoot);
  const helpModal = createHelpModal(modalRoot);
  const settingsModal = createSettingsModal(modalRoot);
  const projectsModal = createProjectsModal(modalRoot);

  initRouter(appRoot, {
    viewportHost,
    pipeDbModal,
    sciCalc,
    helpModal,
    settingsModal,
    projectsModal
  });

  // Реєстр екранів та затверджених модулів
  registerModule(homeScreenModule);
  registerModule(wStypeModule);
  registerModule(wElbowModule);

  navigate("home");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
