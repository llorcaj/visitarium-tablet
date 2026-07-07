(() => {
  const CFG = window.VISITARIUM_QR_CONFIG;
  let currentLanguage = localStorage.getItem("visitarium_qr_language") || CFG.defaultLanguage || "es";
  let qrReader = null;
  let isScanning = false;
  let isOpening = false;
  const $ = (id) => document.getElementById(id);

  function text(key) {
    return (CFG.text[currentLanguage] && CFG.text[currentLanguage][key]) || CFG.text.es[key] || key;
  }
  function setStatus(message) { $("status").textContent = message || ""; }
  function showDebug(rawValue, destination) {
    $("debugBox").classList.remove("hidden");
    $("detectedValue").textContent = rawValue || "";
    $("destinationValue").textContent = destination || "—";
  }
  function hideDebug() {
    $("debugBox").classList.add("hidden");
    $("detectedValue").textContent = "";
    $("destinationValue").textContent = "";
  }
  function renderLanguageButtons() {
    const row = $("languageRow");
    row.innerHTML = "";
    Object.entries(CFG.languages).forEach(([code, label]) => {
      const button = document.createElement("button");
      button.className = "language-button" + (code === currentLanguage ? " active" : "");
      button.textContent = label;
      button.addEventListener("click", () => {
        currentLanguage = code;
        localStorage.setItem("visitarium_qr_language", code);
        render();
      });
      row.appendChild(button);
    });
  }
  function render() {
    $("title").textContent = text("title");
    $("subtitle").textContent = text("subtitle");
    $("scanButton").textContent = text("scan");
    $("stopButton").textContent = text("stop");
    $("homeButton").textContent = text("home");
    $("restartButton").textContent = text("restart");
    $("manualSummary").textContent = text("manualSummary");
    $("manualInput").placeholder = text("manualPlaceholder");
    $("manualButton").textContent = text("open");
    renderLanguageButtons();
  }
  function normaliseRaw(rawValue) {
    return String(rawValue || "").trim();
  }
  function addProtocolIfMissing(rawValue) {
    const value = normaliseRaw(rawValue);
    if (/^https?:\/\//i.test(value)) return value;
    if (value.startsWith("//")) return "https:" + value;
    if (value.toLowerCase().startsWith(CFG.acaiHost.toLowerCase() + "/")) return "https://" + value;
    return value;
  }
  function removeExistingLanguagePrefix(pathname) {
    return pathname.replace(/^\/(en|fr|de|it)(?=\/)/i, "");
  }
  function buildLanguagePath(pathname) {
    const cleanPath = removeExistingLanguagePrefix(pathname);
    const prefix = currentLanguage === "es" ? "" : `/${currentLanguage}`;
    return `${prefix}${cleanPath}`;
  }
  function adaptAcaiUrlToLanguage(rawValue) {
    const withProtocol = addProtocolIfMissing(rawValue);
    let parsed;
    try { parsed = new URL(withProtocol); } catch { return null; }
    if (parsed.hostname.toLowerCase() !== CFG.acaiHost.toLowerCase()) return null;
    parsed.protocol = "https:";
    parsed.pathname = buildLanguagePath(parsed.pathname);
    return parsed.toString();
  }
  function resolveFromFallbackMap(rawValue) {
    const code = normaliseRaw(rawValue).toUpperCase();
    const entry = CFG.fallbackQrMap && CFG.fallbackQrMap[code];
    if (!entry) return null;
    return entry[currentLanguage] || entry.es || null;
  }
  function resolveDestination(rawValue) {
    return adaptAcaiUrlToLanguage(rawValue) || resolveFromFallbackMap(rawValue);
  }
  async function openDestination(rawValue) {
    if (isOpening) return;
    const raw = normaliseRaw(rawValue);
    const destination = resolveDestination(raw);
    showDebug(raw, destination);
    if (!destination) {
      setStatus(text("unknown"));
      return;
    }
    isOpening = true;
    setStatus(text("opening"));
    await stopScanner();
    setTimeout(() => { window.location.href = destination; }, 350);
  }
  async function startScanner() {
    setStatus("");
    hideDebug();
    isOpening = false;
    if (!window.Html5Qrcode) {
      setStatus(text("libraryError"));
      return;
    }
    try {
      $("reader").classList.remove("hidden");
      $("scanButton").classList.add("hidden");
      $("stopButton").classList.remove("hidden");
      qrReader = qrReader || new Html5Qrcode("reader");
      await qrReader.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 260, height: 260 } },
        (decodedText) => { openDestination(decodedText); },
        () => {}
      );
      isScanning = true;
    } catch (error) {
      console.error(error);
      setStatus(text("cameraError"));
      resetScannerUI();
    }
  }
  async function stopScanner() {
    if (!qrReader || !isScanning) {
      resetScannerUI();
      return;
    }
    try {
      await qrReader.stop();
      await qrReader.clear();
    } catch (error) { console.warn(error); }
    isScanning = false;
    resetScannerUI();
  }
  function resetScannerUI() {
    $("reader").classList.add("hidden");
    $("scanButton").classList.remove("hidden");
    $("stopButton").classList.add("hidden");
  }
  function openRouteHome() {
    const destination = CFG.routeHome[currentLanguage] || CFG.routeHome.es;
    showDebug("INICIO_RUTA", destination);
    window.location.href = destination;
  }
  async function restart() {
    await stopScanner();
    hideDebug();
    setStatus("");
    $("manualInput").value = "";
    isOpening = false;
    render();
  }
  function bindEvents() {
    $("scanButton").addEventListener("click", startScanner);
    $("stopButton").addEventListener("click", stopScanner);
    $("homeButton").addEventListener("click", openRouteHome);
    $("restartButton").addEventListener("click", restart);
    $("manualButton").addEventListener("click", () => openDestination($("manualInput").value));
    $("manualInput").addEventListener("keydown", (event) => {
      if (event.key === "Enter") openDestination($("manualInput").value);
    });
  }
  render();
  bindEvents();
})();
