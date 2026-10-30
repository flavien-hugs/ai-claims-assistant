# Prototype web cliquable

Maquette fonctionnelle de validation des parcours assuré et gestionnaire. Elle utilise exclusivement des données synthétiques et un état local au navigateur : aucun appel à l’API, aucune persistance serveur et aucun véritable document transmis.

## Ouvrir

Ouvrir `index.html` dans un navigateur récent ou démarrer un serveur statique depuis la racine du dépôt :

```bash
python -m http.server 8000 --directory docs/prototype
```

Puis visiter <http://localhost:8000>.

## Parcours à essayer

1. Dans l’espace assuré, ouvrir le dossier « Dégât des eaux » ou choisir « Déclarer un sinistre ».
2. Ajouter un fichier de démonstration, enregistrer le brouillon puis soumettre la déclaration.
3. Basculer vers l’espace gestionnaire et ouvrir le dossier à examiner.
4. Corriger une donnée suggérée par l’IA, demander un complément ou enregistrer une décision humaine.

Le changement de rôle, l’ajout de fichier, les formulaires, les confirmations et les notifications ne modifient que la maquette.
