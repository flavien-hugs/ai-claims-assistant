const app = {
  role: "insured",
  route: "home",
  panel: "",
  bannerVisible: true,
  filter: "all",
  query: "",
  attachedFiles: [],
  draft: null,
  isRecording: false,
  decisions: {},
  corrections: {},
  reviewStarted: {},
  complementSent: {},
  claims: [
    { id: "CLM-2026-014", person: "Aïssata Kouadio", type: "Accident automobile", short: "Accident auto", date: "24 oct. 2026", isoDate: "2026-10-24", place: "Cocody, Abidjan", story: "J’étais arrêtée au feu sur le boulevard Latrille quand le véhicule derrière moi m’a percutée. Nous avons rempli un constat et pris des photos des véhicules.", audioTranscript: "J’étais au feu rouge et le véhicule derrière moi m’a percutée à l’arrière.", documents: ["Photo du véhicule 01.jpg", "Constat amiable.pdf", "Note vocale · 00:12.m4a"], status: "En cours d’examen", tone: "warning", last: "Mis à jour aujourd’hui", initials: "AK", priority: "À examiner", missing: "Lieu à confirmer" },
    { id: "CLM-2026-009", person: "Aïssata Kouadio", type: "Dégât des eaux", short: "Dégât des eaux", date: "12 sept. 2026", isoDate: "2026-09-12", place: "Marcory, Abidjan", story: "Une fuite sous l’évier a endommagé le meuble et une partie du sol de la cuisine.", documents: ["Photo cuisine.jpg"], status: "Pièce à fournir", tone: "accent", last: "Mis à jour le 25 sept.", initials: "AK", priority: "Complément attendu", missing: "Devis de réparation" },
    { id: "CLM-2026-004", person: "Aïssata Kouadio", type: "Vol de téléphone", short: "Vol de téléphone", date: "3 août 2026", status: "Dossier clôturé", tone: "success", last: "Clôturé le 16 août", initials: "AK", priority: "Clôturé", missing: "" }
  ],
  queue: [
    { id: "CLM-2026-014", person: "Aïssata Kouadio", initials: "AK", type: "Accident automobile", received: "Aujourd’hui, 09:42", status: "À examiner", tone: "warning", ai: "Analyse prête", gap: "Lieu à confirmer", place: "Cocody, Abidjan", story: "J’étais arrêtée au feu sur le boulevard Latrille quand le véhicule derrière moi m’a percutée. Nous avons rempli un constat et pris des photos des véhicules.", audioTranscript: "J’étais au feu rouge et le véhicule derrière moi m’a percutée à l’arrière.", documents: ["Photo du véhicule 01.jpg", "Constat amiable.pdf", "Note vocale · 00:12.m4a"], date: "24 octobre 2026" },
    { id: "CLM-2026-021", person: "Koffi N’Guessan", initials: "KN", type: "Dégât des eaux", received: "Aujourd’hui, 08:16", status: "À examiner", tone: "warning", ai: "Analyse prête", gap: "Devis manquant", place: "Yopougon, Abidjan", story: "Une canalisation a fui pendant la nuit et l’eau a atteint le salon.", documents: ["Photo du salon.jpg"], date: "30 octobre 2026" },
    { id: "CLM-2026-018", person: "Mariam Traoré", initials: "MT", type: "Accident automobile", received: "Hier, 16:08", status: "Complément reçu", tone: "accent", ai: "À relire", gap: "Nouvelle photo reçue", place: "Plateau, Abidjan", story: "Un deux-roues a heurté le côté droit de mon véhicule à faible vitesse.", documents: ["Vue latérale.jpg", "Photo complémentaire.jpg"], date: "29 octobre 2026" },
    { id: "CLM-2026-012", person: "Jean-Marc Yao", initials: "JY", type: "Bris de glace", received: "Hier, 13:27", status: "En cours de revue", tone: "neutral", ai: "À vérifier", gap: "—", place: "Cocody, Abidjan", story: "Un gravillon a fissuré le pare-brise sur la voie rapide.", documents: ["Pare-brise.jpg"], date: "29 octobre 2026" }
  ]
};

const root = document.querySelector("#view-root");
const breadcrumbRoot = document.querySelector("#breadcrumbs");
const navRoot = document.querySelector("#nav-list");
const toastRoot = document.querySelector("#toast-region");

const icons = {
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
  claims: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12h5M10 16h5"/></svg>',
  queue: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16M4 12h16M4 18.5h10"/><circle cx="18" cy="18" r="2.5"/></svg>',
  archive: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v13H4zM3 4h18v3H3zM9 11h6"/></svg>',
  settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="m19.2 13.8 1.3 1-1.5 2.6-1.6-.5a7 7 0 0 1-1.7 1l-.3 1.7h-3l-.3-1.7a7 7 0 0 1-1.7-1l-1.6.5-1.5-2.6 1.3-1a7 7 0 0 1 0-2l-1.3-1 1.5-2.6 1.6.5a7 7 0 0 1 1.7-1l.3-1.7h3l.3 1.7a7 7 0 0 1 1.7 1l1.6-.5 1.5 2.6-1.3 1a7 7 0 0 1 0 2Z" transform="translate(-1 -1) scale(1.08)"/></svg>'
};

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function statusPill(text, tone = "neutral") {
  return `<span class="status-pill status-pill--${tone}">${esc(text)}</span>`;
}

function currentClaim() {
  return app.claims.find((claim) => claim.id === app.selectedClaim) || app.claims[0];
}

function syncChrome() {
  const insured = app.role === "insured";
  document.body.classList.toggle("insured-mobile-shell", insured);
  document.querySelectorAll("[data-role]").forEach((button) => {
    const active = button.dataset.role === app.role;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelector("#user-name").textContent = insured ? "Aïssata Kouadio" : "Nadia Koné";
  document.querySelector("#user-role").textContent = insured ? "Assurée" : "Gestionnaire sinistres";
  document.querySelector("#user-avatar").textContent = insured ? "AK" : "NK";
  document.querySelector("#top-avatar").textContent = insured ? "AK" : "NK";
  const mobileTabbar = document.querySelector("#mobile-tabbar");
  mobileTabbar.hidden = !insured;
  mobileTabbar.querySelectorAll("[data-nav]").forEach((button) => {
    const active = button.dataset.nav === app.route || (button.dataset.nav === "claims" && app.route === "claim");
    button.toggleAttribute("aria-current", active);
    if (active) button.setAttribute("aria-current", "page");
  });
  const links = insured
    ? [["home", "Vue d’ensemble", "home"], ["claims", "Mes sinistres", "claims"]]
    : [["queue", "À examiner", "queue"]];
  navRoot.innerHTML = links.map(([route, label, icon]) => `
    <button class="nav-item ${app.route === route || (route === "claims" && app.route === "claim") || (route === "queue" && app.route === "review") || (route === "assigned" && app.route === "review") ? "is-active" : ""}" type="button" data-nav="${route}" ${app.route === route ? 'aria-current="page"' : ""}>
      <span class="nav-icon">${icons[icon]}</span><span>${label}</span>${route === "queue" ? `<span class="nav-count">${app.queue.length}</span>` : ""}
    </button>`).join("");
  const crumbs = app.role === "insured"
    ? [["home", "Mon espace"], [app.route, app.route === "new" ? "Nouvelle déclaration" : app.route === "claim" ? "Détail du dossier" : app.route === "files" ? "Mes documents" : ""]]
    : [["queue", "Dossiers à examiner"], [app.route, app.route === "review" ? (app.queue.find((item) => item.id === app.selectedClaim) || app.queue[0]).id : ""]];
  const visibleCrumbs = crumbs.filter(([, label]) => label);
  breadcrumbRoot.innerHTML = visibleCrumbs.map(([route, label], index) => {
    const last = index === visibleCrumbs.length - 1;
    return `${index ? '<span class="crumb-sep" aria-hidden="true">/</span>' : ""}${last ? `<span aria-current="page">${esc(label)}</span>` : `<button type="button" data-nav="${route}">${esc(label)}</button>`}`;
  }).join("");
  document.querySelector("#sidebar").classList.remove("is-open");
  document.querySelector("[data-action='toggle-menu']")?.setAttribute("aria-expanded", "false");
}

function pageHeader(eyebrow, title, description, action = "") {
  return `<header class="page-header"><div class="page-header__copy"><span class="eyebrow">${eyebrow}</span><h1 tabindex="-1">${title}</h1><p>${description}</p></div>${action}</header>`;
}

function insuredHome() {
  const active = app.claims.filter((claim) => claim.tone !== "success").length;
  const current = app.claims.find((claim) => claim.tone === "accent");
  return `
    ${pageHeader("MON ESPACE", "Bonjour, Aïssata", "Vos déclarations et les prochaines étapes, au même endroit.", '<button class="button button--primary" type="button" data-nav="new"><span class="plus" aria-hidden="true">+</span> Déclarer un sinistre</button>')}
    <section class="overview-strip" aria-label="Résumé de mes dossiers">
      <div class="overview-stat"><span class="stat-mark" aria-hidden="true">${icons.claims}</span><div><strong class="stat-value">${active}</strong><span class="stat-label">Dossiers en cours</span></div></div>
      <div class="overview-stat"><span class="stat-mark stat-mark--warm" aria-hidden="true">!</span><div><strong class="stat-value">${current ? 1 : 0}</strong><span class="stat-label">Action à effectuer</span></div></div>
      <div class="overview-stat"><span class="stat-mark stat-mark--green" aria-hidden="true">✓</span><div><strong class="stat-value">1</strong><span class="stat-label">Dossier clôturé</span></div></div>
    </section>
    <div class="home-grid">
      <section aria-labelledby="claims-title">
        <div class="section-heading"><div><h2 id="claims-title">Mes sinistres</h2><p>Retrouvez le statut et la dernière mise à jour.</p></div><button class="text-link" type="button" data-nav="claims">Voir tous les dossiers <span aria-hidden="true">→</span></button></div>
        <div class="case-list" role="list">
          ${app.claims.map((claim) => `
            <button class="case-row" type="button" role="listitem" data-claim="${claim.id}" aria-label="Ouvrir le dossier ${esc(claim.id)}, ${esc(claim.type)}, ${esc(claim.status)}">
              <span class="case-primary"><span class="case-type-icon" aria-hidden="true">${icons.claims}</span><span class="case-name"><strong>${esc(claim.type)}</strong><span>${esc(claim.id)}</span></span></span>
              ${statusPill(claim.status, claim.tone)}
              <span class="case-date"><strong>${esc(claim.date)}</strong><span>${esc(claim.last)}</span></span><span class="row-chevron" aria-hidden="true">›</span>
            </button>`).join("")}
        </div>
      </section>
      <aside class="follow-panel" aria-labelledby="follow-title">
        <div class="follow-panel__top"><h3 id="follow-title">À suivre</h3>${statusPill(current ? current.id : "À jour", "warning")}</div>
        ${current ? `<p class="follow-case-label">${esc(current.type)} · ${esc(current.date)}</p>` : ""}
        <ol class="follow-panel__steps">
          <li class="follow-panel__step"><span class="step-dot step-dot--done" aria-label="Terminé">✓</span><span class="step-copy"><strong>Déclaration reçue</strong><span>${esc(current?.date || "Dossier à jour")}</span></span></li>
          <li class="follow-panel__step"><span class="step-dot step-dot--done" aria-label="Terminé">✓</span><span class="step-copy"><strong>Pièces au dossier</strong><span>${current?.documents?.length || 0} justificatif(s) répertorié(s)</span></span></li>
          <li class="follow-panel__step"><span class="step-dot step-dot--current" aria-label="En cours">3</span><span class="step-copy"><strong>${current?.missing ? "Pièce à fournir" : "Revue par un gestionnaire"}</strong><span>${current?.missing ? esc(current.missing) : "Vous serez informée de la suite"}</span></span></li>
          <li class="follow-panel__step"><span class="step-dot" aria-label="À venir">4</span><span class="step-copy"><strong>${current?.missing ? "Revue par un gestionnaire" : "Décision communiquée"}</strong><span>${current?.missing ? "Après réception de la pièce" : "Étape suivante"}</span></span></li>
        </ol>
        <div class="quiet-note"><span aria-hidden="true">i</span><span>Votre dossier est examiné par une personne. <strong>L’analyse automatique ne prend pas la décision.</strong></span></div>
        ${current ? `<div class="notice-block"><span aria-hidden="true">!</span><p><strong>Une pièce reste à fournir</strong>${esc(current.missing)}. Vous pouvez ajouter une précision à tout moment.<br><button class="text-link" type="button" data-claim="${current.id}">Ouvrir le dossier →</button></p></div>` : ""}
      </aside>
    </div>
    ${app.draft ? `<button class="draft-resume" type="button" data-action="resume-draft"><span><strong>Reprendre votre déclaration</strong><span>${esc(app.draft.type || "Brouillon en cours")}${app.draft.place ? ` · ${esc(app.draft.place)}` : ""}${app.draft.voiceClip ? " · Vocal prêt" : ""}</span></span><span aria-hidden="true">→</span></button>` : ""}`;
}

function claimsList() {
  return `
    ${pageHeader("MON ESPACE", "Mes sinistres", "Consultez vos dossiers et reprenez une démarche sans perdre vos informations.", '<button class="button button--primary" type="button" data-nav="new"><span class="plus" aria-hidden="true">+</span> Déclarer un sinistre</button>')}
    <div class="case-list" role="list">${app.claims.map((claim) => `
      <button class="case-row" type="button" role="listitem" data-claim="${claim.id}" aria-label="Ouvrir ${esc(claim.type)}, ${esc(claim.status)}">
        <span class="case-primary"><span class="case-type-icon" aria-hidden="true">${icons.claims}</span><span class="case-name"><strong>${esc(claim.type)}</strong><span>${esc(claim.id)}</span></span></span>${statusPill(claim.status, claim.tone)}<span class="case-date"><strong>${esc(claim.date)}</strong><span>${esc(claim.last)}</span></span><span class="row-chevron" aria-hidden="true">›</span>
      </button>`).join("")}</div>`;
}

function newClaimView() {
  const draft = app.draft || {};
  return `
    <div class="action-bar"><button type="button" class="back-link" data-nav="home"><span aria-hidden="true">←</span> Retour à mon espace</button><span class="tagline"><i aria-hidden="true"></i> Brouillon conservé dans cette maquette</span></div>
    ${pageHeader("NOUVELLE DÉCLARATION", "Que s’est-il passé ?", "Décrivez l’incident avec vos mots. Vous pourrez compléter ou corriger ces informations avant la revue.")}
    <form id="claim-form" novalidate>
      <section class="panel" aria-labelledby="incident-section">
        <div class="panel__header"><div class="panel__title"><h2 id="incident-section">Les faits</h2><span>Les champs marqués d’un astérisque sont nécessaires pour envoyer la déclaration.</span></div><span class="section-overline">01 / 02</span></div>
        <div class="panel__body">
          <div class="claim-form">
            <div class="field"><label for="claim-type">Type de sinistre <span aria-hidden="true">*</span></label><select id="claim-type" name="type" required><option value="">Choisir un type</option>${["Accident automobile", "Dégât des eaux", "Vol", "Autre"].map((type) => `<option value="${type}" ${draft.type === type ? "selected" : ""}>${type}</option>`).join("")}</select></div>
            <div class="field"><label for="incident-date">Date de l’incident <span aria-hidden="true">*</span></label><input id="incident-date" name="date" type="date" required value="${esc(draft.date || "2026-10-30")}" max="2026-10-30"></div>
            <div class="field field--full"><label for="incident-place">Où cela s’est-il passé ? <span aria-hidden="true">*</span></label><input id="incident-place" name="place" autocomplete="street-address" required placeholder="Commune, quartier ou repère proche" value="${esc(draft.place || "")}"></div>
            <div class="field field--full"><label for="incident-story">Racontez-nous ce qui s’est passé</label><textarea id="incident-story" name="story" placeholder="Écrivez quelques mots ou utilisez l’enregistrement vocal ci-dessous.">${esc(draft.story || "")}</textarea><span class="field-hint">Saisissez au moins 20 caractères ou joignez un vocal. La transcription sera proposée à vérifier.</span></div>
            <div class="field field--full"><section class="voice-capture" aria-labelledby="voice-title"><div class="voice-capture__heading"><strong id="voice-title">Vous préférez parler ?</strong><span>Enregistrez un vocal ; vous pourrez le réécouter et vérifier sa transcription avant l’envoi.</span></div><div class="voice-capture__actions"><button class="button button--secondary voice-record-button" type="button" data-action="toggle-voice" aria-pressed="${app.isRecording}">${app.isRecording ? "■ Arrêter l’enregistrement" : draft.voiceClip ? "↻ Refaire le vocal" : "● Enregistrer un vocal"}</button><label for="claim-voice" class="button button--quiet button--small">Joindre un audio existant</label><input class="media-input" id="claim-voice" type="file" accept="audio/*" aria-label="Choisir un enregistrement vocal existant"></div>${app.isRecording ? '<p class="recording-status" role="status"><span aria-hidden="true"></span> Enregistrement simulé en cours… Appuyez sur Arrêter pour terminer.</p>' : ""}${draft.voiceClip ? `<div class="voice-clip"><span class="voice-clip__icon" aria-hidden="true">♫</span><span class="voice-clip__copy"><strong>Note vocale · ${draft.voiceSource === "file" ? "fichier choisi" : "00:12"}</strong><span>${draft.voiceSource === "file" ? "Audio prêt · maquette" : "Enregistré · prêt à joindre"}</span></span><button type="button" class="text-link" data-action="preview-voice">Écouter</button><div class="voice-transcript" role="status"><strong>Transcription automatique · à vérifier</strong>${esc(draft.audioTranscript || "Transcription de démonstration en attente de traitement.")}<span class="source-tag">Source : note vocale · suggestion IA</span></div><button type="button" class="text-link" data-action="remove-voice">Supprimer le vocal</button></div>` : ""}<p class="voice-prototype-note">Interaction simulée : cette maquette ne demande pas l’accès au microphone et n’enregistre ni n’envoie d’audio réel.</p></section></div>
          </div>
        </div>
      </section>
      <section class="panel" style="margin-top:18px" aria-labelledby="documents-section">
        <div class="panel__header"><div class="panel__title"><h2 id="documents-section">Ajouter des justificatifs</h2><span>Vous pouvez aussi les transmettre plus tard.</span></div><span class="section-overline">02 / 02</span></div>
        <div class="panel__body">
          <div class="upload-zone"><span class="upload-icon" aria-hidden="true">↑</span><span class="upload-copy"><strong>Ajouter des justificatifs</strong><span>Sur téléphone : photo directe ou galerie. Les fichiers restent sur cet appareil dans cette maquette.</span></span><label class="button button--secondary button--small" for="claim-photo">Prendre une photo</label><input class="media-input" id="claim-photo" type="file" accept="image/*" capture="environment" aria-label="Prendre ou choisir une photo"><label class="button button--secondary button--small" for="claim-files">Choisir un fichier</label><input class="media-input" id="claim-files" type="file" accept="image/*,.pdf" multiple aria-label="Choisir des justificatifs depuis les fichiers"></div>
          <div class="file-list" id="file-list" aria-live="polite"></div>
          <div class="quiet-note" style="margin-top:14px"><span aria-hidden="true">i</span><span>Les pièces sont contrôlées avant d’être examinées par l’équipe.</span></div>
          <div class="form-footer"><p class="form-footer__note">En envoyant cette déclaration, vous confirmez que les éléments transmis correspondent à votre récit. Un gestionnaire examinera votre dossier.</p><div class="button-group"><button class="button button--secondary" type="button" data-action="save-draft">Enregistrer le brouillon</button><button class="button button--primary" type="submit">Envoyer la déclaration <span aria-hidden="true">→</span></button></div></div>
        </div>
      </section>
    </form>`;
}

function insuredClaimView() {
  const claim = currentClaim();
  const received = claim.status === "Soumis à l’équipe";
  return `
    <div class="action-bar"><button type="button" class="back-link" data-nav="claims"><span aria-hidden="true">←</span> Mes sinistres</button><span class="tagline"><i aria-hidden="true"></i> Mis à jour aujourd’hui</span></div>
    <div class="detail-header"><div class="detail-title"><span class="eyebrow">DOSSIER ${esc(claim.id)}</span><h1 tabindex="-1">${esc(claim.type)}</h1><div class="detail-meta"><span>Déclaré le ${esc(claim.date)}</span><span>Contrat se terminant par 4821</span>${statusPill(claim.status, claim.tone)}</div></div><button class="button button--secondary" type="button" data-action="add-demo-file">Ajouter une pièce</button></div>
    <div class="detail-layout">
      <div class="detail-main">
        <section class="panel"><div class="panel__header"><div class="panel__title"><h2>Avancement du dossier</h2><span>Nous vous informons lorsque la situation évolue.</span></div></div><div class="panel__body"><ol class="timeline">
          <li class="is-done"><span class="timeline-dot"></span><div><strong>Déclaration reçue</strong><span>24 oct. · 09:42</span></div></li>
          <li class="is-done"><span class="timeline-dot"></span><div><strong>Pièces vérifiées</strong><span>24 oct. · 10:18</span></div></li>
          <li class="is-current"><span class="timeline-dot"></span><div><strong>${received ? "En attente d’examen" : "Revue en cours"}</strong><span>${received ? "Prochaine étape" : "Aujourd’hui"}</span></div></li>
          <li><span class="timeline-dot"></span><div><strong>Décision communiquée</strong><span>À venir</span></div></li>
        </ol></div></section>
        <section class="panel"><div class="panel__header"><div class="panel__title"><h2>Vos justificatifs</h2><span>Les pièces reçues pour cette déclaration.</span></div><button class="button button--secondary button--small" type="button" data-action="add-demo-file">Ajouter une pièce</button></div><div class="panel__body">
          ${(claim.documents || []).map((file) => { const audio = /\.(m4a|mp3|wav|ogg|webm)$/i.test(file); return `<div class="document-row"><span class="doc-icon" aria-hidden="true">${audio ? "AUDIO" : file.toLowerCase().endsWith(".pdf") ? "PDF" : "JPG"}</span><span class="doc-meta"><strong>${esc(file)}</strong><span>${audio ? "Original conservé · transcription liée" : claim.status === "Soumis à l’équipe" ? "Sélectionné pour cette maquette" : "Reçu · vérifié"}</span></span>${statusPill(audio ? "À vérifier" : claim.status === "Soumis à l’équipe" ? "À contrôler" : "Vérifié", audio || claim.status === "Soumis à l’équipe" ? "warning" : "success")}${audio ? '<button class="text-link" type="button" data-action="preview-voice">Écouter</button>' : ""}</div>`; }).join("") || '<p class="empty-state">Aucune pièce jointe à ce dossier.</p>'}
        </div></section>
      </div>
      <aside class="detail-aside">
        <section class="follow-panel"><div class="follow-panel__top"><h3>À savoir</h3>${statusPill("Revue humaine", "neutral")}</div><p style="color:var(--ink-2);font-size:11px">Un gestionnaire vérifie les informations et les justificatifs. Une analyse automatique peut préparer le dossier, mais ne prend pas la décision.</p><div class="subtle-rule"></div><div class="step-copy"><strong>Prochaine étape</strong><span>Le gestionnaire peut vous contacter si un élément doit être précisé.</span></div></section>
        <section class="follow-panel"><div class="follow-panel__top"><h3>Informations déclarées</h3></div><div class="data-list"><div class="data-row"><span class="data-label">Date</span><span class="data-value">${esc(claim.date)}</span></div><div class="data-row"><span class="data-label">Lieu</span><span class="data-value">${esc(claim.place || "Non renseigné")}</span></div><div class="data-row"><span class="data-label">Description</span><span class="data-value">${esc(claim.story || "Non renseignée")}</span></div></div>${claim.audioTranscript ? `<div class="voice-transcript"><strong>Transcription du vocal · suggestion à vérifier</strong>${esc(claim.audioTranscript)}<span class="source-tag">Source : note vocale jointe</span></div>` : ""}</section>
      </aside>
    </div>`;
}

function managerQueue() {
  const list = app.queue.filter((item) => {
    const matchesText = `${item.person} ${item.type} ${item.id}`.toLowerCase().includes(app.query.toLowerCase());
    const matchesFilter = app.filter === "all" || (app.filter === "review" ? item.status.toLowerCase().includes("examin") || item.status.toLowerCase().includes("revue") : item.status.includes("Complément"));
    return matchesText && matchesFilter;
  });
  return `
    ${pageHeader("ESPACE GESTIONNAIRE", "Dossiers à examiner", "Une vue claire des prochaines actions, avec l’origine des informations à portée de main.")}
    <section class="overview-strip" aria-label="Résumé de la file">
      <div class="overview-stat"><span class="stat-mark stat-mark--warm" aria-hidden="true">!</span><div><strong class="stat-value">${app.queue.filter((item) => item.status.toLowerCase().includes("examin") || item.status.toLowerCase().includes("revue")).length}</strong><span class="stat-label">À examiner</span></div></div>
      <div class="overview-stat"><span class="stat-mark" aria-hidden="true">${icons.queue}</span><div><strong class="stat-value">${app.queue.filter((item) => item.status.includes("Complément")).length}</strong><span class="stat-label">Compléments reçus</span></div></div>
      <div class="overview-stat"><span class="stat-mark stat-mark--green" aria-hidden="true">✓</span><div><strong class="stat-value">${Object.keys(app.decisions).length}</strong><span class="stat-label">Décisions dans la maquette</span></div></div>
    </section>
    <div class="section-heading"><div><h2>Votre file de travail</h2><p>Les dossiers sont affichés selon leur statut de traitement.</p></div><span class="tagline"><i aria-hidden="true"></i> Données de démonstration</span></div>
    <div class="manager-toolbar"><label class="search-wrap"><span aria-hidden="true">⌕</span><input class="search-input" id="queue-search" type="search" placeholder="Rechercher une personne ou un dossier" value="${esc(app.query)}" aria-label="Rechercher dans les dossiers"></label><button type="button" class="filter-button ${app.filter === "all" ? "is-active" : ""}" data-filter="all">Tous <span>${app.queue.length}</span></button><button type="button" class="filter-button ${app.filter === "review" ? "is-active" : ""}" data-filter="review">À examiner</button><button type="button" class="filter-button ${app.filter === "supplement" ? "is-active" : ""}" data-filter="supplement">Complément reçu</button></div>
    <section class="panel" aria-label="Dossiers de la file"><div class="panel__body" style="padding:0"><table class="queue-table"><thead><tr><th scope="col">ASSURÉ</th><th scope="col">TYPE DE SINISTRE</th><th scope="col">REÇU</th><th scope="col">ÉTAT</th><th scope="col"><span class="visually-hidden">Action</span></th></tr></thead><tbody>
      ${list.length ? list.map((item) => `<tr><td><div class="queue-person"><span class="person-dot" aria-hidden="true">${item.initials}</span><span><strong>${esc(item.person)}</strong><span>${esc(item.id)}</span></span></div></td><td><span class="queue-type"><strong>${esc(item.type)}</strong><span>${esc(item.gap)}</span></span></td><td class="queue-date">${esc(item.received)}</td><td>${statusPill(item.status, item.tone)}</td><td><button class="row-action" type="button" data-review="${item.id}">Ouvrir le dossier <span aria-hidden="true">→</span></button></td></tr>`).join("") : '<tr><td colspan="5"><div class="empty-state"><strong>Aucun dossier ne correspond</strong>Essayez une autre recherche ou un autre filtre.</div></td></tr>'}
    </tbody></table></div><div class="queue-footer"><span>Affichage de ${list.length} dossiers de démonstration</span><span>Dernière mise à jour : aujourd’hui, 09:42</span></div></section>`;
}

function managerReview() {
  const claim = app.queue.find((item) => item.id === app.selectedClaim) || app.queue[0];
  const decision = app.decisions[claim.id];
  const correction = app.corrections[claim.id] || claim.place;
  const panel = app.panel === "complement" ? complementPanel() : app.panel === "decision" ? decisionPanel() : app.panel === "edit" ? editPanel() : "";
  return `
    <div class="action-bar"><button type="button" class="back-link" data-nav="queue"><span aria-hidden="true">←</span> Retour à la file</button><span class="tagline"><i aria-hidden="true"></i> Dossier assigné à Nadia Koné</span></div>
    <div class="detail-header"><div class="detail-title"><div class="manager-headline"><span class="person-dot" aria-hidden="true">${claim.initials}</span><div><span class="eyebrow">${esc(claim.id)} · ${esc(claim.person)}</span><h1 tabindex="-1">${esc(claim.type)}</h1></div></div><div class="detail-meta"><span>Reçu ${esc(claim.received.toLowerCase())}</span><span>Contrat n°•••• 4821</span>${statusPill(decision ? "Décision enregistrée" : claim.status, decision ? "success" : claim.tone)}</div></div><div class="button-group"><button class="button button--secondary button--small" type="button" data-action="request-complement">Demander un complément</button><button class="button button--primary button--small" type="button" data-action="open-decision" ${decision ? "disabled" : ""}>Enregistrer une décision</button></div></div>
    ${panel}
    <div class="detail-layout">
      <div class="detail-main">
        <section class="panel"><div class="panel__header"><div class="panel__title"><h2>Résumé de la déclaration</h2><span>Récit de l’assuré · source : déclaration</span></div><button class="button button--secondary button--small" type="button" data-action="start-review">${app.reviewStarted[claim.id] ? "Revue démarrée" : "Démarrer la revue"}</button></div><div class="panel__body">${claim.story ? `<p style="max-width:72ch;color:var(--ink-2);font-size:12px;line-height:1.7">« ${esc(claim.story)} »</p>` : '<p class="empty-state">Aucun récit texte. Consultez la note vocale et sa transcription ci-dessous.</p>'}${claim.audioTranscript ? `<div class="voice-transcript"><strong>Transcription automatique · suggestion à vérifier</strong>${esc(claim.audioTranscript)}<span class="source-tag">Source : note vocale jointe · donnée de démonstration</span></div>` : ""}<div class="subtle-rule"></div><div class="detail-meta"><span>Déclaré le ${esc(claim.date)}</span><span>Lieu déclaré : ${esc(claim.place || "Non renseigné")}</span></div></div></section>
        <section class="panel"><div class="panel__header"><div class="panel__title"><h2>Justificatifs</h2><span>Pièces transmises par l’assuré</span></div><span class="tagline"><i aria-hidden="true"></i> ${claim.ai === "En attente" ? "À contrôler" : "Contrôles fichiers passés"}</span></div><div class="panel__body">${(claim.documents || []).map((file) => { const audio = /\.(m4a|mp3|wav|ogg|webm)$/i.test(file); return `<div class="document-row"><span class="doc-icon" aria-hidden="true">${audio ? "AUDIO" : file.toLowerCase().endsWith(".pdf") ? "PDF" : "JPG"}</span><span class="doc-meta"><strong>${esc(file)}</strong><span>${audio ? "Original conservé · transcription liée" : "Donnée de démonstration · fichier non transmis"}</span></span>${statusPill(audio ? claim.audioTranscript ? "À vérifier" : "Transcription en attente" : claim.ai === "En attente" ? "À contrôler" : "Vérifié", audio || claim.ai === "En attente" ? "warning" : "success")}<button class="text-link" type="button" data-action="${audio ? "preview-voice" : "preview-file"}">${audio ? "Écouter" : "Aperçu"}</button></div>`; }).join("") || '<p class="empty-state">Aucune pièce jointe transmise.</p>'}</div></section>
        <section class="panel"><div class="panel__header"><div class="panel__title"><h2>Historique</h2><span>Actions enregistrées sur le dossier</span></div><button class="text-link" type="button" data-action="history">Tout voir</button></div><div class="panel__body"><ol class="timeline"><li class="is-done"><span class="timeline-dot"></span><div><strong>Déclaration reçue</strong><span>Aïssata · 24 oct., 09:42</span></div></li><li class="is-done"><span class="timeline-dot"></span><div><strong>Analyse préparée</strong><span>Système · 24 oct., 10:02</span></div></li><li class="is-current"><span class="timeline-dot"></span><div><strong>Revue humaine</strong><span>Nadia · en cours</span></div></li><li><span class="timeline-dot"></span><div><strong>Décision</strong><span>À enregistrer</span></div></li></ol></div></section>
      </div>
      <aside class="detail-aside">
        <section class="panel"><div class="panel__header"><div class="panel__title"><h2>Pré-analyse</h2><span>${claim.ai === "En attente" ? "Aucune analyse disponible" : "Préparée le 24 oct. à 10:02"}</span></div>${statusPill(claim.ai === "En attente" ? "En attente" : "À vérifier", claim.ai === "En attente" ? "neutral" : "warning")}</div><div class="panel__body">${claim.ai === "En attente" ? '<p class="empty-state">La pré-analyse n’est pas simulée pour cette déclaration. La revue humaine peut commencer à partir des informations reçues.</p>' : `<div class="review-banner"><span class="review-banner__mark" aria-hidden="true">AI</span><div><strong>Suggestion de lecture</strong><p>Exemple fictif. Cette synthèse ne constitue pas une décision.</p></div></div><div class="data-list" style="margin-top:12px"><div class="data-row"><span class="data-label">Type</span><span class="data-value">Collision arrière</span><span class="source-tag">Récit</span></div><div class="data-row"><span class="data-label">Date</span><span class="data-value">${esc(claim.date)}</span><span class="source-tag">Déclaration</span></div><div class="data-row"><span class="data-label">Lieu</span><span class="data-value">${esc(correction)}</span><span class="source-tag">À confirmer</span></div><div class="data-row"><span class="data-label">Tiers impliqué</span><span class="data-value">Oui, d’après le constat</span><span class="source-tag">Constat · p. 1</span></div></div><div class="evidence-note"><strong>Point à vérifier</strong>Le carrefour exact n’est pas visible sur les pièces reçues. Confirmer le lieu avec l’assurée.</div><div class="action-buttons"><button class="button button--secondary button--small" type="button" data-action="edit-extraction">Corriger une donnée</button><button class="button button--quiet button--small" type="button" data-action="why-ai">Comment lire cette analyse</button></div>`}</div></section>
        <section class="follow-panel"><div class="follow-panel__top"><h3>Prochaine action</h3>${statusPill(decision ? "Terminée" : "À vous", decision ? "success" : "accent")}</div><ul class="alert-list"><li><span class="alert-mark" aria-hidden="true"></span><span>${claim.ai === "En attente" ? "Examiner les informations et les pièces transmises." : "Confirmer le lieu de l’incident avant de clôturer la revue."}</span></li><li><span class="alert-mark" aria-hidden="true"></span><span>Vérifier les informations avec les pièces.</span></li></ul><div class="action-buttons"><button class="button button--primary button--small" type="button" data-action="open-decision" ${decision ? "disabled" : ""}>Prendre ma décision</button></div></section>
      </aside>
    </div>`;
}

function complementPanel() {
  const sent = app.complementSent[app.selectedClaim];
  return `<section class="action-panel" style="margin-bottom:18px" aria-labelledby="complement-title"><h3 id="complement-title">${sent ? "Demande prête à être suivie" : "Demander une précision à l’assurée"}</h3>${sent ? '<p>Dans cette maquette, la demande est ajoutée à l’historique local du dossier.</p><button class="button button--secondary button--small" type="button" data-action="close-panel">Fermer</button>' : `<p>Choisissez le point à clarifier et rédigez une demande compréhensible.</p><form id="complement-form"><div class="field"><label for="complement-message">Message</label><textarea id="complement-message" required minlength="8">Pouvez-vous préciser le lieu ou le point à vérifier sur ce dossier ?</textarea></div><div class="action-buttons"><button class="button button--primary button--small" type="submit">Envoyer la demande</button><button class="button button--secondary button--small" type="button" data-action="close-panel">Annuler</button></div></form>`}</section>`;
}

function decisionPanel() {
  const decision = app.decisions[app.selectedClaim];
  return `<section class="action-panel" style="margin-bottom:18px" aria-labelledby="decision-title"><h3 id="decision-title">Enregistrer votre décision</h3><p>Cette action relève du gestionnaire. La suggestion IA ne vaut pas décision. Justifiez votre choix avant confirmation.</p><form id="decision-form"><div class="decision-options"><label class="decision-option"><input type="radio" name="decision" value="Dossier recevable" ${decision?.value === "Dossier recevable" ? "checked" : ""}> <span>Le dossier est recevable</span></label><label class="decision-option"><input type="radio" name="decision" value="Dossier non recevable" ${decision?.value === "Dossier non recevable" ? "checked" : ""}> <span>Le dossier n’est pas recevable</span></label></div><div class="field"><label for="decision-reason">Motif de décision</label><textarea id="decision-reason" name="reason" required minlength="12" placeholder="Expliquez les éléments qui justifient votre décision.">${esc(decision?.reason || "")}</textarea></div><div class="action-buttons"><button class="button button--primary button--small" type="submit">Confirmer la décision</button><button class="button button--secondary button--small" type="button" data-action="close-panel">Revenir au dossier</button></div></form></section>`;
}

function editPanel() {
  const claim = app.queue.find((item) => item.id === app.selectedClaim) || app.queue[0];
  return `<section class="action-panel" style="margin-bottom:18px" aria-labelledby="edit-title"><h3 id="edit-title">Corriger le lieu extrait</h3><p>La valeur proposée reste visible comme suggestion jusqu’à votre vérification.</p><form id="edit-form"><div class="field"><label for="corrected-place">Lieu confirmé</label><input id="corrected-place" name="place" value="${esc(app.corrections[claim.id] || claim.place)}" required></div><div class="action-buttons"><button class="button button--primary button--small" type="submit">Enregistrer la correction</button><button class="button button--secondary button--small" type="button" data-action="close-panel">Annuler</button></div></form></section>`;
}

function render() {
  syncChrome();
  const view = app.role === "insured"
    ? ({ home: insuredHome, claims: claimsList, files: claimsList, claim: insuredClaimView, new: newClaimView }[app.route] || insuredHome)
    : ({ queue: managerQueue, assigned: managerQueue, archive: managerQueue, review: managerReview }[app.route] || managerQueue);
  root.innerHTML = view();
  renderFiles();
}

function announce(title, detail = "", tone = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${tone === "warning" ? "toast--warning" : ""}`;
  toast.innerHTML = `<span class="toast__mark" aria-hidden="true">${tone === "warning" ? "!" : "✓"}</span><span><strong>${esc(title)}</strong>${detail ? `<span>${esc(detail)}</span>` : ""}</span>`;
  toastRoot.append(toast);
  window.setTimeout(() => toast.remove(), 4200);
}

function renderFiles() {
  const list = document.querySelector("#file-list");
  if (!list) return;
  list.innerHTML = app.attachedFiles.map((file, index) => `<div class="file-item"><span class="doc-icon" aria-hidden="true">${file.toLowerCase().endsWith(".pdf") ? "PDF" : "IMG"}</span><span>${esc(file)}</span><small>Prêt dans cette maquette</small><button type="button" class="file-remove" data-remove-file="${index}" aria-label="Retirer ${esc(file)}">×</button></div>`).join("");
}

function storeClaimDraft(form) {
  if (!form) return;
  const data = new FormData(form);
  app.draft = {
    ...app.draft,
    type: String(data.get("type") || ""),
    date: String(data.get("date") || ""),
    place: String(data.get("place") || ""),
    story: String(data.get("story") || ""),
    voiceClip: Boolean(app.draft?.voiceClip),
    audioTranscript: app.draft?.audioTranscript || "",
    voiceSource: app.draft?.voiceSource || "recording"
  };
}

function goto(route) {
  app.route = route;
  app.panel = "";
  render();
  requestAnimationFrame(() => root.querySelector("h1")?.focus({ preventScroll: true }));
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button, a, label");
  if (!target) return;
  if (target.dataset.role) {
    app.role = target.dataset.role;
    app.route = app.role === "insured" ? "home" : "queue";
    app.panel = "";
    render();
    return;
  }
  if (target.dataset.nav) {
    if (target.dataset.nav === "claims" && app.role === "manager") app.route = "queue";
    else goto(target.dataset.nav);
    return;
  }
  if (target.dataset.claim) {
    app.selectedClaim = target.dataset.claim;
    if (app.role === "insured") goto("claim");
    else { app.route = "review"; app.panel = ""; render(); }
    return;
  }
  if (target.dataset.review) {
    app.selectedClaim = target.dataset.review;
    app.route = "review";
    app.panel = "";
    render();
    requestAnimationFrame(() => root.querySelector("h1")?.focus({ preventScroll: true }));
    return;
  }
  if (target.dataset.filter) {
    app.filter = target.dataset.filter;
    render();
    document.querySelector("#queue-search")?.focus();
    return;
  }
  if (target.dataset.removeFile !== undefined) {
    app.attachedFiles.splice(Number(target.dataset.removeFile), 1);
    renderFiles();
    return;
  }
  const action = target.dataset.action;
  if (!action) return;
  if (action === "dismiss-banner") {
    app.bannerVisible = false;
    document.querySelector(".prototype-banner")?.remove();
  } else if (action === "toggle-menu") {
    const sidebar = document.querySelector("#sidebar");
    const open = !sidebar.classList.contains("is-open");
    sidebar.classList.toggle("is-open", open);
    target.setAttribute("aria-expanded", String(open));
  } else if (action === "save-draft") {
    const form = document.querySelector("#claim-form");
    storeClaimDraft(form);
    announce("Brouillon enregistré", "Vos saisies restent dans cette maquette.");
    goto("home");
  } else if (action === "resume-draft") {
    goto("new");
  } else if (action === "toggle-voice") {
    storeClaimDraft(document.querySelector("#claim-form"));
    if (app.isRecording) {
      app.isRecording = false;
      app.draft.voiceClip = true;
      app.draft.voiceSource = "recording";
      app.draft.audioTranscript = "Je roulais vers le Plateau et un véhicule m’a percuté à l’arrière au feu rouge.";
      announce("Vocal prêt à joindre", "Transcription de démonstration disponible, à vérifier.");
    } else {
      app.isRecording = true;
      announce("Enregistrement simulé", "Aucun accès au microphone n’est demandé par cette maquette.", "warning");
    }
    render();
    requestAnimationFrame(() => root.querySelector("[data-action='toggle-voice']")?.focus({ preventScroll: true }));
  } else if (action === "remove-voice") {
    app.draft = { ...app.draft, voiceClip: false, audioTranscript: "" };
    app.isRecording = false;
    render();
    announce("Vocal retiré du brouillon");
  } else if (action === "preview-voice") {
    announce("Aperçu vocal simulé", "La maquette ne contient aucun enregistrement audio réel.", "warning");
  } else if (action === "request-complement") {
    app.panel = app.panel === "complement" ? "" : "complement";
    render();
    root.querySelector("#complement-message")?.focus();
  } else if (action === "open-decision") {
    app.panel = "decision";
    render();
    root.querySelector("input[name='decision']")?.focus();
  } else if (action === "edit-extraction") {
    app.panel = "edit";
    render();
    root.querySelector("#corrected-place")?.focus();
  } else if (action === "close-panel") {
    app.panel = "";
    render();
  } else if (action === "start-review") {
    app.reviewStarted[app.selectedClaim] = true;
    announce("Revue démarrée", "Cette action est enregistrée localement dans la maquette.");
    render();
  } else if (action === "help") {
    announce("Besoin d’aide", "Un gestionnaire peut vous accompagner sur votre dossier.", "warning");
  } else if (action === "notifications") {
    announce("Aucune notification réelle", "Les notifications du prototype sont des exemples fictifs.", "warning");
  } else if (action === "account") {
    announce("Compte de démonstration", "Aucune donnée de compte n’est enregistrée.", "warning");
  } else if (action === "preview-file") {
    announce("Aperçu fictif", "Les pièces affichées sont des données de démonstration.", "warning");
  } else if (action === "history") {
    announce("Historique du prototype", "Les événements affichés sont fictifs.", "warning");
  } else if (action === "why-ai") {
    announce("Suggestion à vérifier", "Les informations proposées doivent être confrontées aux pièces.", "warning");
  } else if (action === "add-demo-file") {
    if (app.role === "insured") {
      const claim = app.claims.find((item) => item.id === app.selectedClaim);
      if (claim) claim.documents = [...(claim.documents || []), "Justificatif ajouté pour la démonstration.jpg"];
      const queueItem = app.queue.find((item) => item.id === app.selectedClaim);
      if (queueItem) queueItem.documents = [...(queueItem.documents || []), "Justificatif ajouté pour la démonstration.jpg"];
    } else {
      const queueItem = app.queue.find((item) => item.id === app.selectedClaim);
      if (queueItem) queueItem.documents = [...(queueItem.documents || []), "Justificatif ajouté pour la démonstration.jpg"];
    }
    render();
    announce("Pièce ajoutée à la maquette", "Aucun fichier n’a été envoyé.");
  }
});

document.addEventListener("change", (event) => {
  if (["claim-files", "claim-photo", "claim-voice"].includes(event.target.id)) {
    app.attachedFiles.push(...Array.from(event.target.files || []).map((file) => file.name));
    if (event.target.id === "claim-voice" && event.target.files?.length) {
      storeClaimDraft(document.querySelector("#claim-form"));
      app.draft.voiceClip = true;
      app.draft.voiceSource = "file";
      app.draft.audioTranscript = "";
    }
    if (["claim-files", "claim-photo"].includes(event.target.id)) storeClaimDraft(document.querySelector("#claim-form"));
    renderFiles();
    if (app.attachedFiles.length) announce("Fichier sélectionné", "Il reste sur votre appareil et n’est pas transmis.");
    if (event.target.id === "claim-voice") render();
    event.target.value = "";
  }
});

document.addEventListener("input", (event) => {
  if (event.target.closest("#claim-form") && event.target.id !== "queue-search") storeClaimDraft(document.querySelector("#claim-form"));
  if (event.target.id === "queue-search") {
    const position = event.target.selectionStart;
    app.query = event.target.value;
    const table = document.querySelector(".queue-table tbody");
    if (!table) return;
    const matches = app.queue.filter((item) => {
      const matchesText = `${item.person} ${item.type} ${item.id}`.toLowerCase().includes(app.query.toLowerCase());
      const matchesFilter = app.filter === "all" || (app.filter === "review" ? item.status.toLowerCase().includes("examin") || item.status.toLowerCase().includes("revue") : item.status.includes("Complément"));
      return matchesText && matchesFilter;
    });
    table.innerHTML = matches.length ? matches.map((item) => `<tr><td><div class="queue-person"><span class="person-dot" aria-hidden="true">${item.initials}</span><span><strong>${esc(item.person)}</strong><span>${esc(item.id)}</span></span></div></td><td><span class="queue-type"><strong>${esc(item.type)}</strong><span>${esc(item.gap)}</span></span></td><td class="queue-date">${esc(item.received)}</td><td>${statusPill(item.status, item.tone)}</td><td><button class="row-action" type="button" data-review="${item.id}">Ouvrir le dossier <span aria-hidden="true">→</span></button></td></tr>`).join("") : '<tr><td colspan="5"><div class="empty-state"><strong>Aucun dossier ne correspond</strong>Essayez une autre recherche ou un autre filtre.</div></td></tr>';
    event.target.setSelectionRange(position, position);
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "claim-form") {
    event.preventDefault();
    const form = event.target;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const story = String(data.get("story") || "").trim();
    if (!app.draft?.voiceClip && story.length < 20) {
      const storyField = form.elements.namedItem("story");
      storyField.setCustomValidity("Racontez les faits (au moins 20 caractères) ou joignez une note vocale.");
      storyField.reportValidity();
      storyField.setCustomValidity("");
      return;
    }
    if (story.length > 0 && story.length < 20 && !app.draft?.voiceClip) return;
    const claim = {
      id: "CLM-2026-024", person: "Aïssata Kouadio", type: String(data.get("type")), short: String(data.get("type")), isoDate: String(data.get("date")), date: new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${String(data.get("date"))}T12:00:00`)), place: String(data.get("place")), story, audioTranscript: app.draft?.audioTranscript || "", documents: [...app.attachedFiles, ...(app.draft?.voiceClip && !app.attachedFiles.some((file) => /\.(m4a|mp3|wav|ogg|webm)$/i.test(file)) ? ["Note vocale · 00:12.m4a"] : [])], status: "Soumis à l’équipe", tone: "warning", last: "À l’instant", initials: "AK", priority: "Nouveau dossier", missing: ""
    };
    app.claims.unshift(claim);
    app.queue.unshift({ id: claim.id, person: claim.person, initials: claim.initials, type: claim.type, received: "À l’instant", status: "À examiner", tone: "warning", ai: "En attente", gap: "Nouvelle déclaration", place: claim.place, story: claim.story, audioTranscript: claim.audioTranscript, documents: claim.documents, date: claim.date });
    app.selectedClaim = claim.id;
    app.draft = null;
    app.attachedFiles = [];
    app.route = "claim";
    app.panel = "";
    render();
    announce("Déclaration transmise", "Le dossier est ajouté à la démonstration locale.");
    requestAnimationFrame(() => root.querySelector("h1")?.focus({ preventScroll: true }));
  } else if (event.target.id === "complement-form") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    app.complementSent[app.selectedClaim] = true;
    app.panel = "complement";
    render();
    announce("Demande prête", "Aucun message n’a été envoyé à une vraie personne.");
  } else if (event.target.id === "decision-form") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    const data = new FormData(event.target);
    const decision = String(data.get("decision") || "");
    const reason = String(data.get("reason") || "").trim();
    if (!decision || reason.length < 12) {
      announce("Décision incomplète", "Choisissez une option et saisissez un motif.", "warning");
      return;
    }
    app.decisions[app.selectedClaim] = { value: decision, reason };
    app.panel = "";
    render();
    announce("Décision enregistrée dans la maquette", "Aucune décision réelle n’a été prise.", "warning");
  } else if (event.target.id === "edit-form") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    app.corrections[app.selectedClaim] = new FormData(event.target).get("place").toString().trim();
    app.panel = "";
    render();
    announce("Correction enregistrée dans la maquette", "La valeur proposée reste traçable comme suggestion IA.");
  }
});

render();
