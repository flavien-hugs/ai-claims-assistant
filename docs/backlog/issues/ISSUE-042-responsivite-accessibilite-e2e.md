# Valider la responsivité, l’accessibilité et les parcours web de bout en bout
> Issue GitHub : [#56](https://github.com/flavien-hugs/ai-claims-assistant/issues/56)

**Epic :** E10<br>
**Priorité :** P1<br>
**Labels :** type:test,area:frontend,priority:P1<br>
**Dépendances :** #031,#032,`#037`,`#038`,`#039`,`#040`,`#041`

## Contexte

Vérifier que l’application web du MVP fonctionne sur différentes tailles d’écran et que les parcours assuré/gestionnaire restent compréhensibles et robustes. Le cahier des charges cite Playwright pour les tests E2E.

## Sous-tâches

- [ ] Définir les tailles d’écran et règles de comportement responsive pour les pages clés.
- [ ] Vérifier navigation clavier, focus, libellés, validations et contrastes de base.
- [ ] Ajouter un scénario E2E pour déclarer un sinistre et en suivre le statut comme assuré.
- [ ] Ajouter un scénario E2E de revue gestionnaire avec correction ou demande de complément et décision humaine.
- [ ] Ajouter des scénarios d’erreur API, session expirée et indisponibilité du traitement IA.
- [ ] Intégrer installation, contrôles et tests frontend au workflow CI existant.

## Critères d’acceptation

- [ ] Les parcours principaux fonctionnent sur viewport mobile et desktop sans débordement bloquant.
- [ ] Les scénarios E2E vérifient les transitions confirmées par l’API.
- [ ] Les tests couvrent les permissions et principaux états d’erreur, pas uniquement le rendu nominal.
- [ ] La suite frontend peut être exécutée localement et dans CI avec ses prérequis documentés.

## Notes d’implémentation

- Utiliser Playwright pour les parcours E2E, conformément au cahier des charges.
- Employer des données synthétiques et un environnement de test isolé.
- Ajouter les contrôles frontend au workflow CI sans supprimer les vérifications backend.

---

**Epic GitHub :** [E10](https://github.com/flavien-hugs/ai-claims-assistant/issues/50)
