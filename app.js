(() => {
  const CFG = window.VISITARIUM_TABLET_CONFIG;
  let currentLanguage = localStorage.getItem("visitarium_tablet_language") || CFG.defaultLanguage || "es";
  let currentDestination = "";
  let qrReader = null;
  let isScanning = false;
  let iframeCheckTimer = null;
  const $ = (id) => document.getElementById(id);

  function t(key) { return (CFG.text[currentLanguage] && CFG.text[currentLanguage][key]) || CFG.text.es[key] || key; }

  function renderTexts() {
    $("scanBtn").textContent = t("scan");
    $("homeBtn").textContent = t("home");
    $("scannerTitle").textContent = t("scannerTitle");
    $("scannerText").textContent = t("scannerText");
    $("startCameraBtn").textContent = t("startCamera");
    $("closeScannerBtn").textContent = t("close");
    $("openExternalBtn").textContent = t("openExternal");
    $("languageSelect").value = currentLanguage;
  }

  function setStatus(message) { $("status").textContent = message || ""; }
  function showScanner() { $("scannerPanel").classList.remove("hidden"); setStatus(""); }
  async function hideScanner() { await stopScanner(); $("scannerPanel").classList.add("hidden"); }

  function normaliseRaw(raw) { return String(raw || "").trim(); }
  function addProtocolIfMissing(rawValue) {
    const value = normaliseRaw(rawValue);
    if (/^https?:\/\//i.test(value)) return value;
    if (value.startsWith("//")) return "https:" + value;
    if (value.toLowerCase().startsWith(CFG.acaiHost.toLowerCase() + "/")) return "https://" + value;
    return value;
  }
  function removeExistingLanguagePrefix(pathname) { return pathname.replace(/^\/(en|fr|de|it)(?=\/)/i, ""); }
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

  function setIframeDestination(destination) {
    currentDestination = destination;
    $("debugDestination").textContent = destination;
    $("debugBox").classList.remove("hidden");
    $("iframeFallback").classList.add("hidden");
    $("acaiFrame").src = destination;
    clearTimeout(iframeCheckTimer);
    iframeCheckTimer = setTimeout(() => { $("iframeFallback").classList.remove("hidden"); }, 5500);
  }

  function openHome() { setIframeDestination(CFG.routeHome[currentLanguage] || CFG.routeHome.es); }

  async function openFromQr(rawValue) {
    const destination = adaptAcaiUrlToLanguage(rawValue);
    if (!destination) { setStatus(t("invalidUrl")); return; }
    setStatus(t("opening"));
    await hideScanner();
    setIframeDestination(destination);
  }

  async function startScanner() {
    setStatus("");
    if (!window.Html5Qrcode) { setStatus(t("libraryError")); return; }
    try {
      qrReader = qrReader || new Html5Qrcode("reader");
      await qrReader.start({ facingMode: "environment" }, { fps: 10, qrbox: { width: 260, height: 260 } }, (decodedText) => openFromQr(decodedText), () => {});
      isScanning = true;
    } catch (error) {
      console.error(error);
      setStatus(t("cameraError"));
    }
  }

  async function stopScanner() {
    if (!qrReader || !isScanning) return;
    try { await qrReader.stop(); await qrReader.clear(); } catch (error) { console.warn(error); }
    isScanning = false;
  }

  function openExternal() { if (currentDestination) window.location.href = currentDestination; }

  function bindEvents() {
    $("scanBtn").addEventListener("click", showScanner);
    $("homeBtn").addEventListener("click", openHome);
    $("startCameraBtn").addEventListener("click", startScanner);
    $("closeScannerBtn").addEventListener("click", hideScanner);
    $("manualOpenBtn").addEventListener("click", () => openFromQr($("manualInput").value));
    $("manualInput").addEventListener("keydown", (e) => { if (e.key === "Enter") openFromQr($("manualInput").value); });
    $("openExternalBtn").addEventListener("click", openExternal);
    $("languageSelect").addEventListener("change", () => {
      currentLanguage = $("languageSelect").value;
      localStorage.setItem("visitarium_tablet_language", currentLanguage);
      renderTexts();
      const converted = currentDestination ? adaptAcaiUrlToLanguage(currentDestination) : null;
      if (converted) setIframeDestination(converted); else openHome();
    });
    $("acaiFrame").addEventListener("load", () => {
      clearTimeout(iframeCheckTimer);
      $("iframeFallback").classList.add("hidden");
    });
  }

  renderTexts();
  bindEvents();
  openHome();
})();
