// What is liquid glass here: the sidebar, the floating controls, the toasts and
// the windows. Columns and cards are content, so they stay plain.

import { startGlass } from "./glass-page.js";

startGlass({
  lens: [
    ".sidebar", ".topbar-title", ".glass-btn", ".tray-tab", ".toast", ".bugShotBar",
    ".auth-panel", ".modal", ".modal-panel", ".col-picker-panel",
  ],
});
