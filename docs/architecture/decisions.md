# Architecture Decision Records — initial

## ADR-001 — Monolithe modulaire
**Décision :** commencer avec un monolithe modulaire et un processus worker séparé.  
**Motif :** limiter la complexité d’exploitation tout en gardant des frontières métier claires.

## ADR-002 — Clean Architecture et DDD
**Décision :** le domaine ne dépend pas de FastAPI, SQLAlchemy ou du fournisseur LLM.  
**Motif :** rendre les règles métier testables et les adaptateurs remplaçables.

## ADR-003 — Human-in-the-loop
**Décision :** aucune décision d’indemnisation n’est produite par le LLM.  
**Motif :** la décision est une responsabilité métier et doit être attribuée à un gestionnaire.

## ADR-004 — Traitements asynchrones
**Décision :** Celery/Redis pour OCR et analyse IA, avec Transactional Outbox pour fiabiliser les événements.  
**Motif :** les appels externes et traitements documentaires ne doivent pas bloquer les requêtes HTTP.

## ADR-005 — Données de démonstration
**Décision :** utiliser exclusivement des données synthétiques dans le dépôt et la démo publique.  
**Motif :** éviter toute exposition de données personnelles ou de documents réels.

## ADR-006 — Stockage objet local compatible MinIO
**Décision :** utiliser l’image Silo maintenue, épinglée à une version, pour le service de stockage objet du Compose de développement.  
**Motif :** l’image MinIO Community référencée par le starter n’est plus récupérable ; le projet MinIO Community est archivé et distribué en source. Silo est un fork compatible qui conserve l’API S3, les variables `MINIO_*`, la commande serveur et le format de données. L’application reste découplée du fournisseur via son port de stockage objet ; aucun adaptateur de stockage métier n’est encore implémenté.
