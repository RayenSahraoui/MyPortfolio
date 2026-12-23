# Portfolio de Rayen Sahraoui

Site en français et en anglais, dans le style « De Tunis à Paris ». Next.js 16, TypeScript, Tailwind CSS 4. Aucune base de données.

## Démarrer

Il faut Node.js 22.18 ou plus récent.

```
npm install
npm run dev      # http://localhost:3000
npm run types    # vérifie les types
npm run build    # version de production
npm run start
```

## Modifier le contenu

Tout le texte est dans `content/`, en français et en anglais côte à côte. Il n'y a rien d'autre à toucher.

| Pour changer | Fichier |
| --- | --- |
| Présentation, résultats, expertises, méthode, compétences | `content/profile.ts` |
| Projets et études de cas | `content/projects.ts` |
| Expériences, diplômes et arrêts du panorama | `content/journey.ts` |
| Photo du site | `public/rayen-sahraoui.webp` (carrée, sans fond, 720 pixels ou plus) |
| Photo pour Google | `public/rayen-sahraoui.jpg` (la même, avec un fond uni) |

- **Témoignages, certifications, distinctions, articles** : les listes sont vides dans `content/profile.ts`. La section apparaît sur le site dès que la liste contient un élément.
- **Projets professionnels et académiques** : le champ `family` (`work` ou `school`) place le projet d'un côté ou de l'autre. Chaque projet a sa page.
- **Difficultés, leçons et liens d'un projet** : champs `challenges`, `lessons` et `links` de `content/projects.ts`. Ils restent invisibles tant qu'ils sont vides.
- **CV en PDF** : il est fabriqué à partir du même contenu. Après une modification, lancez `npm run cv` (Chrome doit être installé), puis vérifiez qu'il tient sur une page.
- **Illustrations** : dessinées en code dans `lib/scene.ts`. Les couleurs de jour et de nuit sont en tête de `app/globals.css`.

## Mettre en ligne avec Vercel

1. Envoyez le code sur GitHub, sur une branche. Vercel crée une adresse d'aperçu.
2. Dans Vercel, ouvrez Settings puis Environment Variables, et ajoutez les variables voulues parmi celles de `.env.example`.
3. Vérifiez l'aperçu, puis fusionnez la branche. Le site public est remplacé.
4. En cas de problème, Vercel permet de revenir à la version précédente depuis Deployments.

| Variable | Rôle | Si elle est vide |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique, seulement avec un nom de domaine personnel | L'adresse donnée par Vercel |
| `RESEND_API_KEY` | Envoi des messages du formulaire (resend.com) | Le formulaire est masqué, l'e-mail reste affiché |
| `CONTACT_FROM`, `CONTACT_TO` | Expéditeur et destinataire | Valeurs par défaut du code |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 | Aucune mesure, aucun bandeau |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console | Pas de balise |

Sans domaine vérifié chez Resend, l'expéditeur par défaut n'écrit qu'à l'adresse du compte Resend : créez donc ce compte avec l'adresse qui doit recevoir les messages.

Les variables sont lues à la construction : relancez un déploiement après chaque changement.

## Référencement

Déjà en place : titre et description par page, adresses canoniques, liens entre les deux langues (hreflang), `sitemap.xml`, `robots.txt`, données structurées (personne, site, projets, fil d'Ariane), image de partage, textes alternatifs, un seul titre principal par page.

À faire après la mise en ligne :

- [ ] Avec un domaine personnel, renseigner `NEXT_PUBLIC_SITE_URL`
- [ ] Ajouter le site dans Google Search Console et y envoyer `/sitemap.xml`
- [ ] Tester une page projet avec le test des résultats enrichis de Google
- [ ] Mettre l'adresse du site sur LinkedIn, GitHub et le CV
- [ ] Partager le lien sur LinkedIn pour vérifier l'image

Si l'ancien site avait d'autres pages connues de Google, ajoutez leurs redirections dans `next.config.ts`.

## Mesure des visites

Avec un identifiant GA4, un bandeau demande l'accord du visiteur. Rien n'est chargé avant un « oui ». Événements envoyés : `cta_projects`, `cta_contact`, `project`, `cv`, `email`, `linkedin`, `github`, `contact_sent`.

Chiffres utiles pour une recherche de CDI : téléchargements du CV, messages envoyés, projets les plus ouverts, pays et source des visites.

## Formulaire

Le serveur vérifie chaque message. Il écarte les robots avec un champ caché et un délai minimal, et limite les essais par adresse. Cette limite est gardée en mémoire par chaque serveur : elle freine les abus sans les bloquer tous. En cas de spam, ajoutez Cloudflare Turnstile. Aucun message n'est conservé par le site.

## Entretien

- Chaque mois : `npm outdated`, puis `npm update`, `npm run types` et `npm run build`.
- Chaque trimestre : `npm audit`, vérifier les liens et envoyer un message de test.
- En avril 2027 : modifier `availability` dans `content/profile.ts` et la dernière étape dans `content/journey.ts`.

## Idées pour la suite

1. Raconter les difficultés et les leçons des études de cas.
2. Ajouter deux ou trois témoignages d'anciens responsables, avec leur accord.
3. Ajouter des captures anonymisées et des liens vers le code.
4. Choisir un nom de domaine personnel.
5. Publier un premier article sur un vrai problème résolu.
