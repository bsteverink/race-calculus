const INSTALL_DISMISS_KEY = "rekenrace-install-dismissed";

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function isIosTablet() {
  const ua = navigator.userAgent || "";
  const iPad = /iPad/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return iPad;
}

function isAndroidTablet() {
  return /Android/i.test(navigator.userAgent || "") && navigator.maxTouchPoints > 0;
}

export function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const swUrl = `${import.meta.env.BASE_URL}sw.js`;
  const hadController = Boolean(navigator.serviceWorker.controller);
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    window.location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(swUrl).catch(() => {});
  });
}

export function setupInstallHint() {
  const hint = document.getElementById("install-hint");
  const text = document.getElementById("install-text");
  const button = document.getElementById("btn-install");
  if (!hint || !text || !button) return;
  if (isStandalone() || localStorage.getItem(INSTALL_DISMISS_KEY) === "1") return;

  let deferredPrompt = null;

  const show = (message, canPrompt) => {
    text.textContent = message;
    button.classList.toggle("hidden", !canPrompt);
    hint.classList.remove("hidden");
  };

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    show("Zet RekenRace op je beginscherm, dan start hij als app.", true);
  });

  button.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    hint.classList.add("hidden");
  });

  document.getElementById("btn-install-dismiss")?.addEventListener("click", () => {
    localStorage.setItem(INSTALL_DISMISS_KEY, "1");
    hint.classList.add("hidden");
  });

  window.addEventListener("appinstalled", () => {
    hint.classList.add("hidden");
  });

  if (isIosTablet()) {
    show("Op de iPad: tik op Deel en daarna op Zet op beginscherm.", false);
  } else if (isAndroidTablet()) {
    show("Op Android: open het menu van de browser en kies App installeren of Toevoegen aan startscherm.", false);
  }
}
