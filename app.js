(() => {
  const CFG = window.VISITARIUM_QR_CONFIG;

  let currentLanguage = localStorage.getItem("visitarium_qr_language") || CFG.defaultLanguage || "es";
  let qrReader = null;
  let isScanning = false;

  const $ = (id) => document.getElementById(id);

  function text(key) {
    return (CFG.text[currentLanguage] && CFG.text[currentLanguage][key]) || CFG.text.es[key] || key;
  }

  function setStatus(message) {
    $("status").textContent = message || "";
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
    $("reloadButton").textContent = text("reload");
    $("manualInput").placeholder = text("manualPlaceholder");
    renderLanguageButtons();
  }

  function normaliseCode(raw) {
    return String(raw || "").trim().toUpperCase();
  }

  function adaptAcaiUrlToLanguage(rawUrl) {
    try {
      const url = new URL(rawUrl);
      if (!url.hostname.includes("visitarium.plandeweb.com")) return rawUrl;

      // Quita prefijo de idioma si existe.
      let path = url.pathname.replace(/^\/(en|fr|de|it)\//, "/");

      // Añade prefijo del idioma activo.
      const langPrefix = currentLanguage === "es" ? "" : `/${currentLanguage}`;
      return `${url.origin}${langPrefix}${path}${url.search}${url.hash}`;
    } catch {
      return null;
    }
  }

  function resolveDestination(rawValue) {
    const original = String(rawValue || "").trim();

    // Si el QR contiene URL completa, la adaptamos al idioma activo.
    if (/^https?:\/\//i.test(original)) {
      return adaptAcaiUrlToLanguage(original);
    }

    // Si contiene un código neutro tipo SALA_01.
    const code = normaliseCode(original);
    const entry = CFG.qrMap[code];

    if (!entry) return null;

    return entry[currentLanguage] || entry.es || null;
  }

  function openDestination(rawValue) {
    const destination = resolveDestination(rawValue);

    if (!destination) {
      setStatus(text("unknown"));
      return;
    }

    setStatus(text("opening"));
    stopScanner();

    setTimeout(() => {
      window.location.href = destination;
    }, 200);
  }

  async function startScanner() {
    setStatus("");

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
        {
          fps: 10,
          qrbox: { width: 260, height: 260 }
        },
        (decodedText) => {
          openDestination(decodedText);
        },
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
    } catch (error) {
      console.warn(error);
    }

    isScanning = false;
    resetScannerUI();
  }

  function resetScannerUI() {
    $("reader").classList.add("hidden");
    $("scanButton").classList.remove("hidden");
    $("stopButton").classList.add("hidden");
  }

  function openRouteHome() {
    const url = CFG.routeHome[currentLanguage] || CFG.routeHome.es;
    window.location.href = url;
  }

  function restart() {
    stopScanner();
    setStatus("");
    $("manualInput").value = "";
    render();
  }

  function bindEvents() {
    $("scanButton").addEventListener("click", startScanner);
    $("stopButton").addEventListener("click", stopScanner);
    $("homeButton").addEventListener("click", openRouteHome);
    $("reloadButton").addEventListener("click", restart);

    $("manualButton").addEventListener("click", () => {
      openDestination($("manualInput").value);
    });

    $("manualInput").addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        openDestination($("manualInput").value);
      }
    });
  }

  render();
  bindEvents();
})();
