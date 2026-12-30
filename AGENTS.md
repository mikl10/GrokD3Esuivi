# Atelier D3E, version d'essai : guide de reprise

Entrée pour tout assistant (Claude, Grok, Codex, Gemini…) ou toute personne qui reprend le projet.

Essai séparé d'un suivi des réparations, bureau et téléphone, avec des affaires d'exemple. **L'outil réellement utilisé est dans le dépôt privé `d3e-suivi`** : vérifier avec l'utilisateur lequel des deux il veut modifier.

## Règles de travail
- Répondre en **français**, court et concret. La personne qui demande n'est pas développeuse : donner les étapes exactes, dire ce qui a été testé et ce qui ne l'a pas été.
- **Montrer avant de modifier** quand le changement est visuel ou important, puis attendre l'accord.
- **Dépôt public** : aucune donnée personnelle ou d'entreprise, aucun nom de client, mot de passe, jeton ou adresse.

## Comment c'est fait
- `index.html` : toute la page, sans étape de construction ni serveur. Données dans le navigateur (`localStorage`, clé `atelier-d3e-pages`).
- Aucun lien avec l'Excel ni avec le serveur de l'entreprise, et il ne faut pas en ajouter ici.

## Tester
`node tests/verifier.js` (Node et Playwright) : page sans erreur, en clair, en sombre, bureau et téléphone.

**État au 30/12/2026 : la page s'ouvre vide et le test échoue.** Dans la fonction `esc` de `index.html`, les codes `&amp;`, `&lt;`, `&gt;` et `&quot;` ont été remplacés par les caractères eux-mêmes lors de la publication, ce qui donne une erreur de syntaxe. Les remettre suffit (vérifié sur une copie). À corriger avec l'accord de l'utilisateur, puis retirer ce paragraphe.
