# Frontend SvelteKit

Application SvelteKit mobile-first pour l’assuré et desktop-first pour le gestionnaire.

## Développement local

Depuis ce dossier :

```bash
cp .env.example .env
npm ci
npm run dev
```

Le frontend écoute sur <http://localhost:5173>. `API_BASE_URL` est lu uniquement côté serveur ; sa valeur locale est `http://127.0.0.1:8000/api/v1`. Aucune clé privée ni aucun JWT ne sont inclus dans le bundle navigateur.

## Vérifications

```bash
npm run check
npm test
npm run build
```

## Contrat et état des fonctionnalités

Les routes `/api/backend/*` servent de passerelle same-origin vers l’API, avec cookies de session `HttpOnly`, `SameSite=Lax` et `Secure` en HTTPS. La passerelle ne journalise ni ne retourne les tokens. Elle ne rejoue automatiquement après renouvellement qu’une requête de lecture, pour éviter les doubles soumissions.

Les espaces assuré et gestionnaire consomment les chemins décrits dans `docs/CAHIER-DES-CHARGES-TECHNIQUE.md`. Le backend actuel ne fournit encore que liveness/readiness et son routeur Claims est vide : connexion, dossiers, documents, transcription et revue ne fonctionneront pas avant l’implémentation de leurs issues backend. L’interface affiche les erreurs de service au lieu de fabriquer des dossiers ou de prétendre qu’une opération a réussi.

L’accès microphone est demandé uniquement au clic de l’assuré. Le navigateur choisit un type MIME pris en charge ; le backend demeure l’autorité pour l’allowlist, la taille, l’antivirus et la conservation. Le vocal est envoyé comme document. La transcription reste un état fourni par l’API, liée au document source et affichée comme suggestion à vérifier.
