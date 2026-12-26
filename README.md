# Gestion des étudiants

Application Web de gestion des étudiants utilisée pour le TP intermédiaire CI/CD.

## Technologies
- HTML5
- CSS3
- JavaScript
- Node.js et npm
- Jest
- GitHub Actions
- GitHub Pages

## Structure
- index.html : structure de la page
- style.css : mise en forme
- app.js : validation des données, partagée avec Jest
- script.js : interface, liste et persistance localStorage
- tests/app.test.js : tests automatisés de validation
- .github/workflows/ci-cd.yml : tests et déploiement

## Lancement
Ouvrir index.html dans un navigateur.

## Installation et tests
```sh
npm ci
npm test
```

Le workflow GitHub Actions exécute les tests à chaque push ou Pull Request vers main. Il publie ensuite le site sur GitHub Pages uniquement après un push sur main et si les tests réussissent.

## Auteur
Monsif Iguider
