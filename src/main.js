import { startGame } from "./game.js";
import { registerServiceWorker, setupInstallHint } from "./pwa.js";

registerServiceWorker();
setupInstallHint();

startGame().catch((error) => {
  console.error(error);
  const loading = document.getElementById("loading");
  if (loading) loading.querySelector("p:last-child").textContent = "Laden is mislukt. Ververs de pagina.";
});
