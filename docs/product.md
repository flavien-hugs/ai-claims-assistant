# Product

## Register

product

## Users

- **Assuré** : déclare un incident souvent depuis son téléphone et dans un contexte stressant ; il veut raconter les faits simplement, prendre une photo ou envoyer une note vocale, puis comprendre la suite.
- **Gestionnaire** : examine les dossiers de son périmètre, vérifie les pièces et les informations extraites, demande des compléments et prend une décision humaine.
- **Administrateur** : gère de façon limitée les comptes et les rôles internes.

## Product Purpose

AI Claims Assistant organise la déclaration et la préanalyse des sinistres dans un dossier compréhensible et traçable. L’expérience assuré est mobile-first dans l’application web SvelteKit : elle guide la personne, lui permet de saisir son récit, de prendre ou choisir des photos et de joindre une note vocale. L’expérience gestionnaire est desktop-first et aide à retrouver les informations utiles dans les pièces. La transcription d’un vocal, comme les autres sorties IA, reste une suggestion liée à son audio source et doit être vérifiée par un gestionnaire. L’IA ne décide jamais de l’acceptation ou du rejet du sinistre.

La réussite se mesure à un parcours clair, à l’état du dossier toujours compréhensible et à la capacité du gestionnaire de vérifier l’origine d’une information avant d’agir.

## Brand Personality

Fiable, humaine, précise et simple d’utilisation. Le langage reste calme, direct et compréhensible, sans ton commercial ni promesse de décision instantanée. Les actions courantes doivent être atteignables en deux clics au plus depuis l’espace de travail pertinent, sauf confirmation nécessaire pour une action sensible.

## Anti-references

- Pas de décision d’assurance présentée comme prise par une IA.
- Pas de résultat ou de notification fictifs présentés comme réels.
- Pas d’interface assuré dense comme un outil interne de gestion.
- Pas de parcours de déclaration inutilement long, de navigation cachée ou de dépendance à un chatbot pour effectuer une action essentielle.
- Pas de pression artificielle, de jargon juridique non expliqué ou de statut transmis uniquement par une couleur.

## Design Principles

1. **Toujours montrer la prochaine étape** : statut, élément attendu et action principale sont visibles sans chercher dans des menus.
2. **Garder les actions proches du dossier** : déclaration, ajout de pièce, correction et demande de complément sont accessibles depuis le contexte concerné.
3. **Montrer ce que l’IA sait et ce qu’elle ne sait pas** : distinguer suggestion, source, information vérifiée et décision humaine.
4. **Traiter les personnes avec considération** : employer un langage simple et posé dans un moment potentiellement difficile.
5. **Protéger sans compliquer** : les droits sont imposés par l’API, et l’interface présente les données avec retenue.
6. **Partir du téléphone de l’assuré** : garder le récit textuel disponible, proposer photo et vocal sans imposer une permission, et préserver un chemin de repli vers la galerie, les fichiers ou le clavier.
7. **Respecter le contenu vocal** : conserver le média original et sa provenance ; présenter toute transcription comme une suggestion à vérifier, jamais comme une vérité ni une décision.

## Supports et interactions

- Le MVP reste une application web responsive SvelteKit, sans application native Flutter publiée.
- Les écrans assuré sont conçus en priorité pour une navigation tactile sur téléphone ; les écrans de revue gestionnaire privilégient l’espace de travail desktop tout en restant responsive.
- La caméra et le microphone ne sont sollicités qu’après une action explicite de l’assuré. Le refus ou l’indisponibilité des permissions doit laisser l’ajout depuis la galerie/fichiers et la saisie texte utilisables.
- Les photos, audios et autres pièces passent par un contrat d’upload sécurisé. La transcription est asynchrone, rattachée au vocal source, versionnée et vérifiable ; le gestionnaire peut écouter l’original et corriger toute information extraite.

## Accessibility & Inclusion

La cible est **WCAG 2.2 niveau AA**. Le prototype doit prévoir une navigation clavier visible, des libellés explicites, un contraste vérifié, une information qui ne dépend pas de la couleur seule, des cibles adaptées au tactile, une mise en page responsive et une réduction des animations selon les préférences système.
