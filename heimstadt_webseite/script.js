// Sobald die Seite geladen ist, wenden wir die Config an
document.addEventListener("DOMContentLoaded", () => {

    // --- FARBEN / THEME ANWENDEN ---
    document.documentElement.style.setProperty('--primary', Config.theme.primaryColor);
    document.documentElement.style.setProperty('--bg-color', Config.theme.bgColor);
    document.documentElement.style.setProperty('--section-bg', Config.theme.sectionColor);
    document.documentElement.style.setProperty('--text-color', Config.theme.textColor);

    // --- TEXTE & TITEL SETZEN ---
    document.getElementById("page-title").innerText = Config.serverName;
    document.getElementById("nav-name").innerText = Config.serverName;
    document.getElementById("nav-logo").src = Config.logoUrl;

    // Hero Section
    document.getElementById("hero-title").innerText = Config.hero.title;
    document.getElementById("hero-subtitle").innerText = Config.hero.subtitle;
    
    // Buttons Startseite
    const btnJoin = document.getElementById("btn-join");
    btnJoin.innerHTML = `<i class="fas fa-play"></i> ${Config.hero.joinButtonText}`;
    btnJoin.href = Config.links.fivem;

    const btnDiscord = document.getElementById("btn-discord");
    btnDiscord.innerHTML = `<i class="fab fa-discord"></i> ${Config.hero.discordButtonText}`;
    btnDiscord.href = Config.links.discord;

    // Über Uns Section
    document.getElementById("about-title").innerText = Config.about.title;
    document.getElementById("about-desc").innerText = Config.about.description;
    
    // Server Infos
    document.getElementById("server-ip").innerText = Config.server.ip;
    document.getElementById("server-domain").innerText = Config.domain;
    document.getElementById("server-status").innerText = Config.server.status;

    // Footer
    document.getElementById("footer-name").innerText = Config.serverName;
    const footerDomain = document.getElementById("footer-domain");
        footerDomain.innerText = Config.domain;
        footerDomain.href = `https://${Config.domain}`;

    // --- FEATURES DYNAMISCH GENERIEREN ---
    const featuresGrid = document.getElementById("features-grid");
    featuresGrid.innerHTML = ""; // Container leeren
    
    Config.features.forEach(feature => {
        const featureCard = document.createElement("div");
        featureCard.className = "feature-card";
        
        featureCard.innerHTML = `
            <i class="${feature.icon}"></i>
            <h3>${feature.title}</h3>
            <p>${feature.desc}</p>
        `;
        
        featuresGrid.appendChild(featureCard);
    });

    // --- REGELN DYNAMISCH GENERIEREN ---
    const rulesList = document.getElementById("rules-list");
    rulesList.innerHTML = ""; // Container leeren
    
    Config.rules.forEach(rule => {
        const li = document.createElement("li");
        li.innerText = rule;
        rulesList.appendChild(li);
    });
});
