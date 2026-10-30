# Fournir l’administration minimale dans le frontend
> Issue GitHub : [#55](https://github.com/flavien-hugs/ai-claims-assistant/issues/55)

**Epic :** E10<br>
**Priorité :** P1<br>
**Labels :** type:feature,area:frontend,priority:P1<br>
**Dépendances :** #002,#006,#009,#029,#033

## Contexte

Couvrir le périmètre minimal d’administration déjà prévu dans le cahier des charges, sans créer un portail d’administration étendu.

## Sous-tâches

- [ ] Créer une page protégée de liste des utilisateurs internes.
- [ ] Permettre la création d’un utilisateur interne avec les rôles exposés par l’API.
- [ ] Permettre l’activation et la désactivation d’un compte interne.
- [ ] Afficher les journaux d’audit et indicateurs via les endpoints administratifs spécifiés au cahier des charges, sous réserve des permissions correspondantes.
- [ ] Présenter les erreurs d’autorisation et les opérations réussies sans exposer de secret.

## Critères d’acceptation

- [ ] Seul un rôle autorisé accède aux vues et actions ; l’API vérifie aussi chaque permission.
- [ ] Les créations et changements d’état affichent le résultat confirmé par l’API.
- [ ] Les journaux et indicateurs ne révèlent pas de données au-delà des permissions prévues.
- [ ] Les vues utilisent les données retournées par l’API et présentent les erreurs si un endpoint requis est indisponible ; aucun contenu fictif n’est présenté comme réel.

## Notes d’implémentation

- Limiter les écrans et actions au périmètre minimal du cahier des charges.
- Ne pas contourner les restrictions de rôle par masquage d’éléments frontend uniquement.

---

**Epic GitHub :** [E10](https://github.com/flavien-hugs/ai-claims-assistant/issues/50)
