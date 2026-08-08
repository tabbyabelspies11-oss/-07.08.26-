const Config = {
    // ---------------------------------------------------
    // 1. ALLGEMEINE EINSTELLUNGEN
    // ---------------------------------------------------
    serverName: "Heimstadt RP",
    domain: "heimstadt-rp.com", // Deine Domain (wird auf der Seite angezeigt)
    logoUrl: "https://via.placeholder.com/150x150.png?text=Logo", // Link zu deinem Server-Logo (z.B. Imgur)

    // ---------------------------------------------------
    // 2. DESIGN & FARBEN
    // ---------------------------------------------------
    theme: {
        primaryColor: "#e63946",   // Hauptfarbe (z.B. Buttons, Highlights)
        bgColor: "#1a1a2e",        // Seiten-Hintergrundfarbe
        sectionColor: "#16213e",   // Hintergrundfarbe für abwechselnde Sektionen
        textColor: "#f1f1f1"       // Allgemeine Textfarbe
    },

    // ---------------------------------------------------
    // 3. STARTBEREICH (HERO)
    // ---------------------------------------------------
    hero: {
        title: "Willkommen auf Heimstadt RP",
        subtitle: "Dein Leben. Deine Geschichte. Dein Roleplay.",
        joinButtonText: "Jetzt Beitreten",
        discordButtonText: "Unser Discord"
    },

    // ---------------------------------------------------
    // 4. LINKS & VERBINDUNGSDATEN
    // ---------------------------------------------------
    links: {
        discord: "https://discord.gg/deinlink",
        fivem: "fivem://connect/play.heimstadt-rp.de" // Der Join-Link (z.B. FiveM, Alt:V etc.)
    },
    server: {
        ip: "play.heimstadt-rp.de", // Deine Game-Server IP
        status: "Online" // Kann z.B. geändert werden
    },

    // ---------------------------------------------------
    // 5. ÜBER UNS (ABOUT)
    // ---------------------------------------------------
    about: {
        title: "Über Heimstadt RP",
        description: "Heimstadt RP ist ein lebendiger Server, der viel Wert auf echtes, immersives Roleplay legt. Egal ob als Polizist, Medic, Gangmitglied oder loyaler Zivilist – bei uns schreibst du deine eigene Geschichte. Schließe dich einer stark wachsenden Community auf heimstadt-rp.com an!"
    },

    // ---------------------------------------------------
    // 6. FEATURES
    // ---------------------------------------------------
    // Hier kannst du unendlich viele Features mit Icons hinzufügen. 
    // Icons findest du unter: https://fontawesome.com/icons (z.B. 'fas fa-car')
    features: [
        { icon: "fas fa-shield-alt", title: "Hardcore RP", desc: "Strenges Regelwerk, das für ein möglichst realistisches Erlebnis sorgt." },
        { icon: "fas fa-car", title: "Custom Cars", desc: "Wir haben hunderte von Import-Fahrzeugen im System. Für jeden Geschmack etwas dabei." },
        { icon: "fas fa-briefcase", title: "Jobs & Fraktionen", desc: "Ob LSPD, LSMD, Mechaniker oder illegale Machenschaften, du entscheidest deinen Weg." },
        { icon: "fas fa-chart-line", title: "Wirtschaft", desc: "Ein ausbalanciertes Wirtschaftssystem sorgt für langzeit Motivation." }
    ],

    // ---------------------------------------------------
    // 7. REGELWERK
    // ---------------------------------------------------
    rules: [
        "Behandle jeden Spieler mit Respekt und Freundlichkeit.",
        "RDM (Random Deathmatch) & VDM (Vehicle Deathmatch) sind verboten.",
        "Meta-Gaming (Das Nutzen von Informationen außerhalb des Spiels) ist nicht gestattet.",
        "Bleibe immer im Charakter! (Kein Fail-RP)",
        "Buguse und Exploiting führen zu einem permanenten Ausschluss.",
        "Weitere und detailliertere Regeln findest du auf unserem Discord!"
    ]
};
