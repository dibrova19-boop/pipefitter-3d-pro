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
import { createPrint1to1Modal } from "./ui/print1to1.js";

import { homeScreenModule } from "./tools/homeScreen.js";
import { wElbowModule } from "./tools/wElbowTool.js";
import { wReducerCutModule } from "./tools/wReducerCutTool.js";
import { wStypeModule } from "./tools/wStypeTool.js";
import {
  wS0Module,
  wS0Z90Module,
  wSpoolAlphaModule,
  wSpoolAHModule,
  wTurn90AlphaModule,
  wTurn90AHModule
} from "./tools/welded2dOffsetsTool.js";
import {
  bSpoolAlphaModule,
  bSpoolAHModule,
  bZ90AlphaModule,
  bZ90AHModule,
  bTurn90AlphaModule,
  bTurn90AHModule
} from "./tools/bent2dOffsetsTool.js";
import {
  wRollParAlphaModule,
  wRollParAHModule,
  wRollUpAlphaModule,
  wRollUpAHModule,
  wRollSideAlphaModule,
  wRollSideAHModule,
  bRollParAlphaModule
} from "./tools/rolling3dTool.js";
import { wBranchPipeModule } from "./tools/wBranchPipeTool.js";
import { wBranchElbowModule } from "./tools/wBranchElbowTool.js";
import { wMiterModule } from "./tools/wMiterTool.js";
import { refFlangeModule } from "./tools/refFlangeTool.js";
import { refPipesElbowsModule } from "./tools/refPipesElbowsTool.js";
import { refTeesReducersModule } from "./tools/refTeesReducersTool.js";
import { refThreadsWrenchesModule } from "./tools/refThreadsWrenchesTool.js";
import { pipeRoute3dModule } from "./tools/pipeRoute3dTool.js";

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
  const print1to1Modal = createPrint1to1Modal(modalRoot);

  initRouter(appRoot, {
    viewportHost,
    pipeDbModal,
    sciCalc,
    helpModal,
    settingsModal,
    projectsModal,
    print1to1Modal
  });

  // Реєстр екранів та затверджених модулів (v0.6: 30/30 активних модулів)
  registerModule(homeScreenModule);
  registerModule(wElbowModule);
  registerModule(wReducerCutModule);
  registerModule(wStypeModule);
  registerModule(wS0Module);
  registerModule(wS0Z90Module);
  registerModule(wSpoolAlphaModule);
  registerModule(wSpoolAHModule);
  registerModule(wTurn90AlphaModule);
  registerModule(wTurn90AHModule);

  // Гнуті 2D-обводи (6 модулів)
  registerModule(bSpoolAlphaModule);
  registerModule(bSpoolAHModule);
  registerModule(bZ90AlphaModule);
  registerModule(bZ90AHModule);
  registerModule(bTurn90AlphaModule);
  registerModule(bTurn90AHModule);

  // Просторові 3D Rolling обводи (7 модулів)
  registerModule(wRollParAlphaModule);
  registerModule(wRollParAHModule);
  registerModule(wRollUpAlphaModule);
  registerModule(wRollUpAHModule);
  registerModule(wRollSideAlphaModule);
  registerModule(wRollSideAHModule);
  registerModule(bRollParAlphaModule);

  // Врізки, Сегменти та Розгортки 1:1 (3 модулі)
  registerModule(wBranchPipeModule);
  registerModule(wBranchElbowModule);
  registerModule(wMiterModule);

  // Суднобудівні довідники (4 модулі)
  registerModule(refFlangeModule);
  registerModule(refPipesElbowsModule);
  registerModule(refTeesReducersModule);
  registerModule(refThreadsWrenchesModule);

  // Модуль №5: 3D-траса · Пачка труб · Відводи (1 великий модуль)
  registerModule(pipeRoute3dModule);

  navigate("home");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
