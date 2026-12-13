# ADR-002 — Fournisseur de transcription vocale

- **Statut :** candidat retenu pour un POC, choix de production en attente de validation produit, sécurité et juridique.
- **Date :** 30 octobre 2026.
- **Périmètre :** transcription asynchrone des récits vocaux d’assurés ; l’audio original reste le justificatif de référence.

## Contexte

Les notes vocales contiennent une voix et potentiellement des données personnelles ou sensibles. Elles sont déjà conservées dans le stockage du produit ; aucun fournisseur externe ne doit être appelé avant l’upload, l’analyse antivirus, l’autorisation de traitement et l’enregistrement de la provenance. La transcription est une suggestion à vérifier, jamais une décision.

Le MVP cible des récits courts et enregistrés sur téléphone, traités en tâche de fond par Celery/Outbox. Il doit supporter le français et être évalué sur des voix, accents, lieux et bruits représentatifs des pays réellement ciblés. Une locale `fr-FR` annoncée par un fournisseur ne prouve pas une qualité suffisante pour le français local.

## Options étudiées

| Option | Intérêt | Limites / vérifications |
|---|---|---|
| **Azure AI Speech — fast transcription** | Endpoint dédié aux fichiers terminés ; `fr-FR` figure dans les locales Speech ; `francecentral` apparaît parmi les régions Fast Transcription. Microsoft décrit le traitement des requêtes courtes en mémoire sans stockage au repos. | Il faut confirmer la disponibilité réelle de la ressource, les conditions contractuelles et la région autorisée par le responsable du traitement. Aucun niveau de précision pour le français d’Afrique centrale n’est présumé ; benchmark obligatoire. |
| **OpenAI API — `gpt-transcribe`** | API fichier simple, détection de langue disponible, formats courants et coût publié de 0,0045 USD/minute au 30/10/2026. Pertinent comme comparateur de qualité. | Les endpoints de transcription en région Europe sont soumis à des contrôles de rétention MAM/ZDR ; les options et l’éligibilité doivent être confirmées pour le compte. La limite fichier documentée est de 25 MB. Mesurer le coût et la qualité sur l’audio cible. |
| **Whisper autohébergé** | Les fichiers peuvent rester dans l’infrastructure contrôlée par le produit. | Exploitation, dimensionnement CPU/GPU, latence, disponibilité et mises à jour deviennent notre responsabilité ; comparer coût total et qualité plutôt que le seul prix API. |

## Orientation proposée

Isoler le fournisseur derrière le port `TranscriptionProvider` et construire un **POC comparatif Azure AI Speech fast transcription / OpenAI `gpt-transcribe`**, sans verrouiller le schéma métier sur une réponse fournisseur. Pour le premier POC, essayer Azure Speech en région `francecentral` comme candidat de confidentialité et de traitement régional, et utiliser OpenAI uniquement comme comparateur si l’évaluation et l’approbation de traitement le permettent.

Ce n’est **pas encore une décision d’envoi des voix réelles en production**. Avant mise en service, le responsable projet doit préciser les pays d’usage, exigences de résidence, bases contractuelles, consentement/notice, durée de rétention et budget. Si ces conditions interdisent l’externalisation ou si le benchmark n’atteint pas le seuil produit, passer au candidat autohébergé ou à un autre fournisseur validé.

## Protocole de sélection avant trafic de production

1. Utiliser un corpus synthétique ou des enregistrements collectés avec consentement spécifique ; aucune voix réelle non autorisée dans les fixtures.
2. Évaluer les mêmes clips sur chaque fournisseur, langue/locale et environnement réseau, avec transcription humaine de référence.
3. Mesurer WER/CER, préservation des noms, dates, lieux et négations, taux de silence/absence de parole, latence, erreurs et coût par minute ; publier les résultats et les distributions, pas une moyenne seule.
4. Revoir DPA, région effective de traitement et stockage, rétention, sous-traitants, chiffrement, suppression, disponibilité et procédure de panne.
5. Faire confirmer les conditions de traitement avant toute donnée d’assuré ; aucune sortie IA ne remplace la revue humaine.

## Conséquences d’architecture

- Interface de port en Application ; adaptateurs HTTP fournisseur dans Infrastructure ; aucun SDK fournisseur dans Domain ou dans le frontend.
- Appel depuis Celery/Outbox, après vérification du statut antivirus, avec timeout, retry borné, idempotence et statut d’échec exploitable.
- Conserver le document audio original et rattacher chaque sortie à l’identifiant/version du document, au fournisseur/modèle, à la langue déclarée ou détectée et à la version du contrat.
- Ne pas journaliser les octets audio, le transcript complet, les secrets ni les prompts. Journaliser seulement les métadonnées techniques nécessaires.
- Afficher les erreurs et l’absence de transcription sans empêcher l’écoute de l’original par un gestionnaire autorisé.

## Sources officielles consultées

- [Azure Speech — confidentialité et sécurité Speech-to-text](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/speech-to-text/data-privacy-security)
- [Azure Speech — régions prises en charge](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/regions)
- [Azure Speech — langues prises en charge](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support)
- [OpenAI — transcription fichier et formats](https://developers.openai.com/api/docs/guides/speech-to-text)
- [OpenAI — prix API](https://developers.openai.com/api/docs/pricing)
- [OpenAI — contrôles de données et rétention](https://developers.openai.com/api/docs/guides/your-data)
