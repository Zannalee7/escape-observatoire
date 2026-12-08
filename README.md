# L'observatoire fermé · escape game de révision

Chapitre « La structure du globe terrestre » (SVT 1re spécialité, thème 1B).
Site statique (HTML, CSS, JavaScript), sans serveur. Les polices (Special Elite, Alegreya) se chargent depuis Google Fonts ; sans connexion, des polices de secours sont utilisées.

## Mise en ligne sur GitHub Pages
1. Crée un dépôt public et envoie `index.html`, `style.css`, `app.js` et ce fichier.
2. Settings > Pages > « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Adresse : `https://<ton-compte>.github.io/<nom-du-depot>/`.


## Principe
Une pièce illustrée avec cinq objets cliquables. Chaque objet cache une énigme ; chaque énigme résolue donne un chiffre. Les cinq chiffres ouvrent la porte. Un indice coûte 2 minutes (`PENALITE_MIN` en haut de `app.js`).
Pour 22 élèves : 6 équipes (4 × 4 + 2 × 3), 35 à 45 minutes. La progression est enregistrée dans le navigateur de chaque équipe.

## Limite
Les réponses sont vérifiées dans le navigateur : suffisant en classe, mais pas inviolable.
