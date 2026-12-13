# Initialiser le frontend SvelteKit responsive et son contrat API
> Issue GitHub : [#51](https://github.com/flavien-hugs/ai-claims-assistant/issues/51)

**Epic :** E10<br>
**Priorité :** P0<br>
**Labels :** type:feature,area:frontend,priority:P0<br>
**Dépendances :** #001,#005

## Contexte

Créer le socle du client web prévu par le cahier des charges. Le frontend est une application SvelteKit responsive, mobile-first pour l’assuré et desktop-first pour la revue gestionnaire, indépendante des modules métier backend et consommatrice de leurs contrats HTTP.

## Sous-tâches

- [ ] Créer l’application SvelteKit dans un espace frontend dédié, cohérent avec les répertoires `apps/` existants.
- [ ] Définir l’URL de l’API par environnement sans embarquer de secret dans le bundle navigateur.
- [ ] Créer un client HTTP typé aligné sur OpenAPI et une gestion commune des erreurs.
- [ ] Mettre en place les layouts, la navigation par rôle et les états de page partagés.
- [ ] Définir les règles de responsive tactile pour les écrans assuré et la densité desktop pour les écrans gestionnaire.
- [ ] Prévoir les états d’autorisation, refus et indisponibilité des capacités caméra/microphone, sans bloquer les parcours alternatifs.
- [ ] Définir avec le backend une stratégie de session compatible avec JWT, renouvellement et révocation.
- [ ] Documenter les commandes d’installation, de démarrage, de vérification et de build.

## Critères d’acceptation

- [ ] L’application démarre localement et peut joindre une API configurée.
- [ ] Les erreurs HTTP et validations sont présentées sans fuite de données sensibles.
- [ ] Le renouvellement et la fermeture de session suivent le contrat backend.
- [ ] Les règles de rôle côté interface ne sont pas considérées comme une autorisation.
- [ ] La configuration API et le démarrage frontend sont documentés.
- [ ] Le socle expose une navigation tactile utilisable et les vues restent utilisables au clavier sur desktop.

## Notes d’implémentation

- Utiliser SvelteKit, tel que retenu dans le cahier des charges.
- Ne pas choisir un mécanisme de stockage de jetons qui expose des secrets par défaut au JavaScript client ; documenter le choix d’intégration avec le backend.
- La logique métier demeure dans l’application backend.
- Les fonctions média ne sont jamais sollicitées au chargement ; les permissions sont demandées à la suite d’un geste explicite.

---

**Epic GitHub :** [E10](https://github.com/flavien-hugs/ai-claims-assistant/issues/50)
