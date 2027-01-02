@AGENTS.md

# Whaazz, site et espace commerçant (guide pour Claude)

Whaazz donne aux commerçants du Cameroun un agent IA qui répond à leurs clients sur WhatsApp. L'API, l'agent n8n, les paiements, ce qui est fait et ce qui reste à faire sont décrits dans le `CLAUDE.md` du dépôt `KOMI18/whaazz`, la référence du projet : lis-le avant une tâche qui dépasse l'affichage.

**Ce dépôt est public : n'y écris jamais de secret ni de donnée de commerçant ou de client.**

## Comment travailler
- Réponds en français, simplement. Textes du site en français, avec les accents, au vouvoiement, courts, sans promesse fausse.
- `main` est la production (Vercel déploie à chaque push, https://whaazz.invity.site). Dans une session cloud, travaille sur une branche et ouvre une pull request, sauf si on te demande de pousser sur `main`.
- Quand un changement dépend d'une nouvelle route de l'API, déploie l'API d'abord.

## Commandes
```bash
pnpm install --frozen-lockfile   # pas npm : package-lock.json est ancien et ne correspond plus
npx tsc --noEmit
npx eslint app components services lib   # il reste d'anciennes erreurs : n'en ajoute pas
NEXT_PUBLIC_API_URL=http://localhost:3001/api npx next build
```
Variables : `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL`.

## Repères
- Pages publiques : `app/page.tsx` (tout le site public sur une seule page, par choix du propriétaire : vendre, réserver, fonctionnement, tarifs, questions ; les anciennes adresses y redirigent dans `next.config.ts`), `confidentialite`, `mentions-legales`. Toute nouvelle page publique va dans `app/sitemap.ts`.
- `app/payer/[token]` : page ouverte par le client du commerçant pour payer sa commande. Sans compte, non indexée, sans donnée personnelle.
- Espace commerçant : `app/dashboard/*`. Menu dans `components/layouts/menu-items`, accès par activité dans `proxy.ts` (garder les deux cohérents).
- `app/dashboard/admin` : administration (statistiques, commerçants, leurs clients, suspension, offre, note). Le menu s'affiche si la connexion renvoie `admin: true` ; c'est l'API qui protège les données.
- Éléments communs de l'espace : `components/dashboard/ui.tsx`. Site public : `components/site/*`. Couleurs dans `app/globals.css`.
- `components/agents/write-help.tsx` : aide IA au texte ou à la voix, pour le rôle et les consignes de l'agent et pour la description des produits.
- Appels à l'API : `lib/api.ts` et `services/*`. Montrer l'erreur avec `apiErrorMessage`.
- `lib/plans.ts` recopie les prix, limites, durées et remises de `src/utils/plans.ts` côté API : garder les deux identiques.
- Vérifier chaque écran sur téléphone (390 px) et sur ordinateur, au clavier, avec les états vide, chargement et erreur.
- Ne pas promettre sur le site ce que l'application ne fait pas. Si le paiement change, relire la FAQ, les tarifs, la confidentialité et les mentions légales.
