# Prototype web cliquable

Maquette fonctionnelle de validation des parcours assuré et gestionnaire. Le parcours assuré est mobile-first : raccourcis de navigation au pouce, choix d’une photo depuis l’appareil ou les fichiers, récit texte ou note vocale et aperçu d’une transcription à vérifier. La revue gestionnaire reste plus dense et desktop-first.

> Toutes les données sont synthétiques et locales : aucun appel à l’API, aucune persistance serveur, aucun audio enregistré ou envoyé. L’enregistrement et la transcription sont simulés pour valider les écrans et les états. La prise de photo utilise seulement le sélecteur de fichier du navigateur et peut ouvrir l’appareil sur mobile selon le support du navigateur.

## Ouvrir

Ouvrir `index.html` dans un navigateur récent ou démarrer un serveur statique depuis la racine du dépôt :

```bash
python -m http.server 8000 --directory docs/prototype
```

Puis visiter <http://localhost:8000>.

## Parcours à essayer

1. Sur téléphone ou viewport étroit, utiliser les raccourcis fixes « Accueil », « Mes dossiers » et « Déclarer ».
2. Ouvrir une nouvelle déclaration, saisir un récit ou simuler un enregistrement vocal puis arrêter pour afficher sa transcription d’exemple.
3. Ajouter une photo/fichier de test, enregistrer le brouillon puis soumettre ; le récit texte peut être omis si un vocal est joint.
4. Basculer vers l’espace gestionnaire, ouvrir le dossier et vérifier le vocal original et sa transcription indiquée comme suggestion.
5. Corriger une donnée suggérée par l’IA, demander un complément ou enregistrer une décision humaine.

Le changement de rôle, l’ajout de fichier, les formulaires, les confirmations et les notifications ne modifient que la maquette.
