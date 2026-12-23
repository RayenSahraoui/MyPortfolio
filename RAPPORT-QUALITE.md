# Rapport de qualité, 23 décembre 2026

Mesures faites sur la version de production, lancée sur une machine de test. Elles sont à refaire sur l'adresse publique après la mise en ligne.

## Vitesse et qualité (Lighthouse)

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Accueil, mobile | 94 | 100 | 100 | 100 | 1,0 s | 0,001 |
| Projets, mobile | 98 | 100 | 100 | 100 | 0,9 s | 0 |
| Accueil, ordinateur | 100 | 100 | 100 | 100 | 0,2 s | 0,017 |

L'INP se mesure seulement avec de vrais visiteurs. Le temps de blocage, qui en donne une idée, est de 280 ms au plus.

## Vérifications

- Accessibilité automatique (axe) sur les 30 pages, de jour sur ordinateur et de nuit sur mobile : aucun problème.
- 86 liens internes : aucun lien cassé. Les adresses inconnues répondent bien 404.
- Largeurs de 320 à 1920 pixels sur cinq pages : aucun débordement.
- Formulaire : champs vides, adresse fausse, robot, message illisible, envois répétés et panne d'envoi sont gérés.
- Bandeau de mesure : rien n'est chargé avant l'accord, le refus est retenu et le choix peut être changé.
- Mouvements réduits, premier lien « Aller au contenu », menu mobile et filtre des projets : vérifiés.
- `npm audit` : aucune faille connue.

## Problèmes trouvés et corrigés

- Couleurs de jour visibles dans les sections de nuit.
- Tour et minaret par-dessus le texte sur mobile.
- Titre des pages placé hors du contenu principal pour les lecteurs d'écran.
- Nom du bouton de langue différent du texte affiché.
- Cassure dans le ciel de l'accueil sur mobile.
- CV sur deux pages, ramené à une.
- Adresse provisoire de Vercel dans le plan du site, remplacée par www.rayensahraoui.com.
- Titres du parcours sous le bas de l'écran sur ordinateur portable.
- Moitié droite de la page Contact vide sans formulaire : le formulaire est maintenant toujours affiché.
- Menu qui disparaissait au défilement : il reste visible, et les titres visés par un lien ne passent plus dessous.

## Pas encore vérifié

- L'envoi réel d'un message, qui demande une clé Resend.
- Safari et Firefox : tous les essais ont été faits avec Chrome.
- Un lecteur d'écran utilisé par une personne.
- La photo d'origine fait 360 pixels : une image plus grande serait plus nette.
