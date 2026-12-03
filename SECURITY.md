# Sécurité

Ce portfolio est un site statique (React) hébergé sur GitHub Pages : il n'a ni base de données, ni compte utilisateur, ni mot de passe.

## Signaler un problème

Si vous pensez avoir trouvé une faille, écrivez à **djohozinc@gmail.com** avant toute publication. Merci de décrire le problème et la page concernée.

## Bonnes pratiques appliquées

- Aucune clé secrète dans le code (la clé EmailJS du formulaire est publique par conception).
- Liens externes ouverts avec `rel="noopener noreferrer"`.
- Formulaire de contact protégé contre le spam (champ piège, délai, longueurs maximales).
- Compilation du site par GitHub Actions avec des droits minimaux, sans cartes de débogage (source maps) publiées.
- Mises à jour des dépendances suivies automatiquement par Dependabot.
