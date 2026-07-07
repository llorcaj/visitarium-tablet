/*
  VISITARIUM QR READER - CONFIGURACIÓN

  Lo importante está aquí.

  Cada QR físico debería contener un código neutro:
  SALA_01
  SALA_02
  VIVIENDA_01
  etc.

  Después, aquí vinculamos cada código con sus URLs en Acai.
*/

window.VISITARIUM_QR_CONFIG = {
  defaultLanguage: "es",

  languages: {
    es: "Español",
    en: "English",
    fr: "Français",
    de: "Deutsch",
    it: "Italiano"
  },

  routeHome: {
    es: "https://visitarium.plandeweb.com/centro-visitarium/",
    en: "https://visitarium.plandeweb.com/en/centro-visitarium/",
    fr: "https://visitarium.plandeweb.com/fr/centro-visitarium/",
    de: "https://visitarium.plandeweb.com/de/centro-visitarium/",
    it: "https://visitarium.plandeweb.com/it/centro-visitarium/"
  },

  /*
    EJEMPLOS TEMPORALES.
    Cuando tengamos las URLs exactas de cada punto de Acai,
    sustituimos estas URLs por las definitivas.
  */
  qrMap: {
    "CENTRO_INICIO": {
      es: "https://visitarium.plandeweb.com/centro-visitarium/",
      en: "https://visitarium.plandeweb.com/en/centro-visitarium/",
      fr: "https://visitarium.plandeweb.com/fr/centro-visitarium/",
      de: "https://visitarium.plandeweb.com/de/centro-visitarium/",
      it: "https://visitarium.plandeweb.com/it/centro-visitarium/"
    },

    "SALA_01": {
      es: "https://visitarium.plandeweb.com/centro-visitarium/",
      en: "https://visitarium.plandeweb.com/en/centro-visitarium/",
      fr: "https://visitarium.plandeweb.com/fr/centro-visitarium/",
      de: "https://visitarium.plandeweb.com/de/centro-visitarium/",
      it: "https://visitarium.plandeweb.com/it/centro-visitarium/"
    },

    "SALA_02": {
      es: "https://visitarium.plandeweb.com/centro-visitarium/",
      en: "https://visitarium.plandeweb.com/en/centro-visitarium/",
      fr: "https://visitarium.plandeweb.com/fr/centro-visitarium/",
      de: "https://visitarium.plandeweb.com/de/centro-visitarium/",
      it: "https://visitarium.plandeweb.com/it/centro-visitarium/"
    }
  },

  text: {
    es: {
      title: "Lector QR",
      subtitle: "Selecciona idioma y escanea el QR de la sala.",
      scan: "Escanear QR",
      stop: "Detener cámara",
      home: "Inicio ruta",
      reload: "Reiniciar",
      opening: "Abriendo contenido…",
      unknown: "QR no reconocido. Prueba con otro código o introdúcelo manualmente.",
      cameraError: "No se ha podido abrir la cámara. Revisa permisos.",
      libraryError: "No se ha cargado la librería QR.",
      manualPlaceholder: "Ej.: SALA_01"
    },
    en: {
      title: "QR reader",
      subtitle: "Choose language and scan the room QR code.",
      scan: "Scan QR",
      stop: "Stop camera",
      home: "Route home",
      reload: "Restart",
      opening: "Opening content…",
      unknown: "QR not recognised. Try another code or enter it manually.",
      cameraError: "Camera could not be opened. Check permissions.",
      libraryError: "QR library has not loaded.",
      manualPlaceholder: "E.g.: SALA_01"
    },
    fr: {
      title: "Lecteur QR",
      subtitle: "Choisissez la langue et scannez le QR de la salle.",
      scan: "Scanner QR",
      stop: "Arrêter caméra",
      home: "Début du parcours",
      reload: "Redémarrer",
      opening: "Ouverture du contenu…",
      unknown: "QR non reconnu. Essayez un autre code ou saisissez-le manuellement.",
      cameraError: "Impossible d’ouvrir la caméra. Vérifiez les autorisations.",
      libraryError: "La librairie QR n’a pas été chargée.",
      manualPlaceholder: "Ex. : SALA_01"
    },
    de: {
      title: "QR-Leser",
      subtitle: "Sprache wählen und QR-Code des Raums scannen.",
      scan: "QR scannen",
      stop: "Kamera stoppen",
      home: "Routenstart",
      reload: "Neu starten",
      opening: "Inhalt wird geöffnet…",
      unknown: "QR nicht erkannt. Anderen Code versuchen oder manuell eingeben.",
      cameraError: "Kamera konnte nicht geöffnet werden. Berechtigungen prüfen.",
      libraryError: "QR-Bibliothek wurde nicht geladen.",
      manualPlaceholder: "Z. B.: SALA_01"
    },
    it: {
      title: "Lettore QR",
      subtitle: "Scegli la lingua e scansiona il QR della sala.",
      scan: "Scansiona QR",
      stop: "Ferma fotocamera",
      home: "Inizio percorso",
      reload: "Riavvia",
      opening: "Apertura contenuto…",
      unknown: "QR non riconosciuto. Prova un altro codice o inseriscilo manualmente.",
      cameraError: "Impossibile aprire la fotocamera. Controlla i permessi.",
      libraryError: "La libreria QR non è stata caricata.",
      manualPlaceholder: "Es.: SALA_01"
    }
  }
};
