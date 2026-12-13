<svelte:head>
	<title>AI Claims Assistant — Un dossier clair, du début à la suite</title>
</svelte:head>

<section class="hero page-wrap">
	<div class="hero-copy">
		<p class="eyebrow">Déclaration et revue de sinistres</p>
		<h1>Quand un sinistre arrive, <span>la suite doit être simple.</span></h1>
		<p class="hero-lead">
			Racontez ce qui s’est passé, ajoutez vos justificatifs et suivez les prochaines étapes.
			Un gestionnaire examine votre dossier ; l’IA l’aide à préparer sa revue sans prendre la décision.
		</p>
		<div class="action-row">
			<a class="button" href="/login">Accéder à mon espace <span aria-hidden="true">→</span></a>
			<a class="button secondary" href="/assured/claims">Voir mes dossiers</a>
		</div>
		<p class="hero-note"><span class="dot"></span> Vos photos, votre récit et vos prochaines étapes, réunis au même endroit.</p>
	</div>
	<div class="hero-art" aria-label="Une déclaration suivie par une personne">
		<div class="art-sun"></div>
		<div class="art-document">
			<div class="document-top"><span class="document-icon">✓</span><span>DOSSIER SINISTRE</span><span class="status good">Reçu</span></div>
			<h2>Votre déclaration<br />est entre de bonnes mains.</h2>
			<div class="document-line wide"></div><div class="document-line"></div>
			<div class="document-foot"><span class="avatar">NK</span><span><strong>Examen humain</strong><small>Un gestionnaire vérifiera les éléments.</small></span></div>
		</div>
		<div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div>
		<div class="art-chip chip-photo"><span>▧</span> Photos</div>
		<div class="art-chip chip-voice"><span>◖</span> Note vocale</div>
	</div>
</section>

<section class="journey page-wrap">
	<div class="section-title"><div><p class="eyebrow">Un parcours accompagné</p><h2>De votre récit à une décision humaine.</h2></div></div>
	<div class="journey-grid">
		<article class="journey-step"><span class="step-number">01</span><h3>Vous racontez</h3><p>Depuis votre téléphone, écrivez, prenez une photo ou enregistrez un vocal.</p></article>
		<article class="journey-step"><span class="step-number">02</span><h3>Le dossier se structure</h3><p>Les pièces sont regroupées. Les suggestions automatiques restent identifiées et vérifiables.</p></article>
		<article class="journey-step"><span class="step-number">03</span><h3>Une personne examine</h3><p>Le gestionnaire peut vérifier les éléments, poser une question et prendre la décision.</p></article>
	</div>
</section>

<section class="role-section page-wrap">
	<div class="section-title"><div><p class="eyebrow">Choisir un espace</p><h2>Avancer sans chercher où cliquer.</h2></div></div>
	<div class="role-grid">
		<a class="role-card card" href="/assured/claims"><span class="role-icon">↗</span><div><h3>Je suis assuré</h3><p>Déclarer ou retrouver mes dossiers</p></div><span class="role-arrow">→</span></a>
		<a class="role-card card" href="/manager/claims"><span class="role-icon manager-icon">⌕</span><div><h3>Je suis gestionnaire</h3><p>Ouvrir la file de dossiers à examiner</p></div><span class="role-arrow">→</span></a>
	</div>
	<p class="service-note">Les espaces et actions nécessitent une connexion. L’API métier est encore en cours d’implémentation.</p>
</section>

<style>
	.hero { min-height: 540px; display: grid; grid-template-columns: 1fr .92fr; align-items: center; gap: 48px; padding-top: 36px; }
	.hero-copy h1 { max-width: 680px; margin-bottom: 22px; }
	.hero-copy h1 span { color: var(--teal); }
	.hero-lead { max-width: 590px; color: #53635f; font-size: 1.08rem; }
	.hero-note { margin: 20px 0 0; color: var(--muted); font-size: .88rem; }
	.dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 8px; background: #42a28b; }
	.hero-art { position: relative; min-height: 420px; display: grid; place-items: center; overflow: hidden; border-radius: 30px; background: #e8eee6; }
	.art-sun { position: absolute; width: 280px; height: 280px; top: 10px; right: 5%; border-radius: 50%; background: #d6e4d4; }
	.art-orbit { position: absolute; border: 1px solid #bacfc2; border-radius: 50%; }
	.orbit-one { width: 390px; height: 250px; transform: rotate(-34deg); }
	.orbit-two { width: 440px; height: 310px; transform: rotate(38deg); }
	.art-document { position: relative; z-index: 1; width: min(82%, 390px); padding: 24px; background: var(--paper); border-radius: 18px; box-shadow: 0 20px 45px #35584b20; transform: rotate(-3deg); }
	.document-top { display: flex; align-items: center; gap: 9px; color: var(--muted); font-size: .67rem; font-weight: 800; letter-spacing: .11em; }
	.document-top .status { margin-left: auto; letter-spacing: normal; text-transform: none; }
	.document-icon { width: 28px; height: 28px; display: grid; place-items: center; background: var(--teal-soft); color: var(--teal); border-radius: 9px; font-size: 1rem; }
	.art-document h2 { margin: 25px 0 20px; font-size: 1.55rem; }
	.document-line { width: 61%; height: 7px; margin: 9px 0; border-radius: 10px; background: #e8ece6; }
	.document-line.wide { width: 90%; }
	.document-foot { display: flex; align-items: center; gap: 10px; margin-top: 26px; padding-top: 18px; border-top: 1px solid var(--line); font-size: .8rem; }
	.document-foot small { display: block; color: var(--muted); margin-top: 3px; }
	.avatar { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%; background: #f2dfc7; color: #63451c; font-size: .72rem; font-weight: 800; }
	.art-chip { position: absolute; z-index: 2; padding: 12px 16px; display: flex; gap: 9px; align-items: center; background: #fffefa; border: 1px solid #dce3dc; border-radius: 13px; box-shadow: 0 10px 24px #35584b16; font-size: .83rem; font-weight: 700; }
	.chip-photo { top: 15%; left: 7%; transform: rotate(-5deg); }.chip-voice { bottom: 16%; right: 7%; transform: rotate(4deg); }
	.art-chip span { color: var(--teal); font-size: 1.1rem; }
	.journey { margin-top: 20px; }
	.journey-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
	.journey-step { padding: 22px 24px; border-top: 1px solid #a9c4b7; }
	.step-number { color: var(--teal); font-size: .75rem; font-weight: 800; letter-spacing: .12em; }
	.journey-step h3 { margin: 22px 0 8px; font-size: 1.1rem; }
	.journey-step p { margin: 0; color: var(--muted); font-size: .9rem; }
	.role-section { padding-bottom: 20px; }
	.role-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
	.role-card { padding: 21px; display: flex; align-items: center; gap: 15px; text-decoration: none; }
	.role-card:hover { border-color: #93bdb2; }
	.role-icon { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 13px; background: var(--teal-soft); color: var(--teal); font-size: 1.25rem; }
	.manager-icon { background: #f5ead6; color: var(--gold); }
	.role-card h3 { margin: 0 0 5px; font-size: 1rem; }.role-card p { margin: 0; color: var(--muted); font-size: .85rem; }
	.role-arrow { margin-left: auto; color: var(--teal); font-size: 1.2rem; }
	.service-note { margin: 14px 0 0; color: var(--muted); font-size: .82rem; }
	@media (max-width: 720px) { .hero { display: flex; flex-direction: column; align-items: stretch; gap: 25px; padding-top: 24px; } .hero-art { min-height: 300px; } .art-document { padding: 18px; } .journey-grid, .role-grid { grid-template-columns: 1fr; } .journey-step { padding: 16px 6px; } .journey-step h3 { margin-top: 12px; } }
</style>
