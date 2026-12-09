const projects = window.projects ?? [];
const projectCount = document.querySelector("#project-count");
const kazujiContainer = document.querySelector("#kazuji-feature");
const featuredContainer = document.querySelector("#featured-projects");
const ecosystemContainer = document.querySelector("#ecosystem-project");
const strangerContainer = document.querySelector("#stranger-proposal");
const publicProjectsContainer = document.querySelector("#public-projects");
const otherProjectsContainer = document.querySelector("#other-projects");

const kazuji = projects.find(project => project.spotlight === "kazuji");
const featuredProjects = projects.filter(project => project.featured);
const ecosystemProjects = projects.filter(project => project.collection === "Glucontinuum");
const strangerTiles = projects.find(project => project.previewUrl);
const publicProjects = projects.filter(project =>
  !project.featured &&
  !project.spotlight &&
  !project.collection &&
  !project.previewUrl &&
  (project.siteUrl || project.repoUrl)
);
const otherProjects = projects.filter(project =>
  !project.featured &&
  !project.spotlight &&
  !project.collection &&
  !project.previewUrl &&
  !project.siteUrl &&
  !project.repoUrl
);

projectCount.textContent = projects.length + " PROJETOS SELECIONADOS";

if (kazuji) {
  const brand = safeURL(kazuji.wordmarkUrl);
  const icon = safeURL(kazuji.iconUrl);
  kazujiContainer.innerHTML =
    '<article class="kazuji-card">' +
      '<div class="kazuji-brand-row">' +
        (brand ? '<img class="kazuji-wordmark" src="' + escapeHTML(brand) + '" alt="Kazuji Reader" loading="lazy" />' : "<span>Kazuji Reader</span>") +
        '<span class="kazuji-category">ANDROID · MANGÁ</span>' +
      "</div>" +
      '<div class="kazuji-main">' +
        '<div class="kazuji-copy">' +
          '<p class="kazuji-eyebrow">SITE OFICIAL DO APLICATIVO</p>' +
          '<h2 id="kazuji-heading" aria-label="Descubra, organize e leia no seu ritmo.">Descubra, organize<br />e leia <em>no seu ritmo.</em></h2>' +
          "<p>" + escapeHTML(kazuji.description) + "</p>" +
          '<ul class="kazuji-highlights">' +
            kazuji.highlights.map(item => "<li>" + escapeHTML(item) + "</li>").join("") +
          "</ul>" +
          '<div class="project-actions">' +
            linkMarkup(kazuji.siteUrl, kazuji.siteLabel, "project-action project-action--kazuji-primary", kazuji.name + " — " + kazuji.siteLabel) +
            linkMarkup(kazuji.repoUrl, kazuji.repoLabel, "project-action project-action--kazuji-secondary", kazuji.name + " — " + kazuji.repoLabel) +
          "</div>" +
        "</div>" +
        '<div class="kazuji-art">' +
          (icon ? '<img src="' + escapeHTML(icon) + '" alt="" width="192" height="192" loading="lazy" />' : "") +
          '<span class="kazuji-art-caption" aria-hidden="true">LEITOR DE MANGÁS<br />CÓDIGO ABERTO</span>' +
          '<span class="kazuji-orbit kazuji-orbit--one"></span>' +
          '<span class="kazuji-orbit kazuji-orbit--two"></span>' +
        "</div>" +
      "</div>" +
    "</article>";
}

featuredContainer.innerHTML = featuredProjects.map(project =>
  '<article class="feature-card">' +
    '<div class="feature-card-top">' +
      '<span class="project-type">' + escapeHTML(project.type ?? "PROJETO") + "</span>" +
      '<span class="feature-mark" aria-hidden="true">' + escapeHTML(project.symbol ?? "") + "</span>" +
    "</div>" +
    "<h3>" + escapeHTML(project.name) + "</h3>" +
    "<p>" + escapeHTML(project.description) + "</p>" +
    '<div class="project-actions">' +
      linkMarkup(project.siteUrl, project.siteLabel ?? "Abrir o site", "project-action project-action--site", project.name + " — " + (project.siteLabel ?? "Abrir o site")) +
      linkMarkup(project.repoUrl, "Código público no GitHub", "project-action project-action--code", project.name + " — Código público no GitHub") +
    "</div>" +
  "</article>"
).join("");

const releases = ecosystemProjects.find(project => project.name === "Glucontinuum Releases");
const ecosystemParts = ecosystemProjects.filter(project => project !== releases);
if (releases) {
  ecosystemContainer.innerHTML =
    '<div class="ecosystem-copy">' +
      '<p class="project-type">SAÚDE DIGITAL · ANDROID, WEB E RELÓGIO</p>' +
      '<h3>Glucontinuum</h3>' +
      "<p>Site oficial para conhecer o app nativo, acompanhar o ecossistema e baixar a versão mais recente para Android.</p>" +
      '<div class="project-actions project-actions--stacked">' +
        linkMarkup(releases.siteUrl, releases.siteLabel, "project-action project-action--gluco-primary", releases.name + " — " + releases.siteLabel) +
        linkMarkup(releases.downloadUrl, releases.downloadLabel, "project-action project-action--gluco-secondary", releases.name + " — " + releases.downloadLabel) +
        linkMarkup(releases.repoUrl, releases.repoLabel, "project-action project-action--gluco-code", releases.name + " — " + releases.repoLabel) +
      "</div>" +
      '<figure class="ecosystem-preview">' +
        '<img src="/assets/glucontinuum-android.png" alt="Prévia do aplicativo Android Glucontinuum com dados fictícios" width="1440" height="3088" loading="lazy" />' +
        "<figcaption>Prévia do app Android · dados fictícios</figcaption>" +
      "</figure>" +
    "</div>" +
    '<div class="ecosystem-details">' +
      '<div class="ecosystem-parts">' +
        ecosystemParts.map(project =>
          '<article class="ecosystem-part">' +
            '<p class="project-type">' + escapeHTML(project.type) + "</p>" +
            "<h4>" + escapeHTML(project.name.replace("Glucontinuum ", "")) + "</h4>" +
            "<p>" + escapeHTML(project.description) + "</p>" +
            '<span class="private-code-label">CÓDIGO PRIVADO</span>' +
          "</article>"
        ).join("") +
      "</div>" +
      '<p class="ecosystem-public-note">O site e o repositório público de releases estão nos botões ao lado.</p>' +
    "</div>";
}

if (strangerTiles) {
  strangerContainer.innerHTML =
    '<article class="stranger-promo">' +
      '<div class="stranger-promo-copy">' +
        '<p class="project-type">JOGO WEB · JOGÁVEL NO NAVEGADOR</p>' +
        "<h2 id=\"stranger-heading\">Stranger Tiles</h2>" +
        "<p>" + escapeHTML(strangerTiles.description) + "</p>" +
        '<p class="stranger-status">Escolha uma faixa do jogo ou importe áudio do dispositivo. O app abre em uma subpágina desta prévia.</p>' +
      "</div>" +
      '<div class="stranger-promo-action project-actions">' +
        linkMarkup(strangerTiles.gameUrl, strangerTiles.gameLabel, "project-action project-action--stranger", strangerTiles.name + " — " + strangerTiles.gameLabel) +
        linkMarkup(strangerTiles.previewUrl, strangerTiles.previewLabel, "project-action project-action--stranger-secondary", strangerTiles.name + " — " + strangerTiles.previewLabel) +
      "</div>" +
    "</article>";
}

const orderedPublicProjects = publicProjects.slice().sort((a, b) =>
  Number(Boolean(b.siteUrl && b.repoUrl)) - Number(Boolean(a.siteUrl && a.repoUrl))
);
publicProjectsContainer.innerHTML = orderedPublicProjects.map(project =>
  '<article class="public-project-card">' +
    '<p class="project-type">' + escapeHTML(project.type ?? "PROJETO") + "</p>" +
    "<h3>" + escapeHTML(project.name) + "</h3>" +
    '<p class="other-project-description">' + escapeHTML(project.description) + "</p>" +
    '<div class="project-actions">' +
      linkMarkup(project.siteUrl, project.siteLabel ?? "Site do projeto", "project-action project-action--site", project.name + " — " + (project.siteLabel ?? "Site do projeto")) +
      linkMarkup(project.repoUrl, project.repoLabel ?? "Código no GitHub", "project-action project-action--code", project.name + " — " + (project.repoLabel ?? "Código no GitHub")) +
    "</div>" +
  "</article>"
).join("");

otherProjectsContainer.innerHTML = otherProjects.map(project =>
  '<article class="other-project-card">' +
    '<p class="project-type">' + escapeHTML(project.type ?? "PROJETO") + "</p>" +
    "<h3>" + escapeHTML(project.name) + "</h3>" +
    '<p class="other-project-description">' + escapeHTML(project.description) + "</p>" +
    '<span class="no-public-link">Sem site público por enquanto</span>' +
  "</article>"
).join("");

function linkMarkup(value, label, className, accessibleName = label) {
  const href = safeURL(value);
  if (!href) return "";
  const isExternal = new URL(href).origin !== window.location.origin;
  const ariaLabel = accessibleName + (isExternal ? " — abre em uma nova aba" : "");
  return '<a class="' + escapeHTML(className) + '" href="' + escapeHTML(href) + '" aria-label="' + escapeHTML(ariaLabel) + '"' +
    (isExternal ? ' target="_blank" rel="noopener noreferrer"' : "") +
    ">" + escapeHTML(label) + (isExternal ? '<span class="new-tab-hint" aria-hidden="true">nova aba</span>' : "") + "</a>";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function safeURL(value) {
  if (!value) return null;
  try {
    const url = new URL(value, window.location.href);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
