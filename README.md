# Novalea Academy

Plateforme vitrine de formation construite avec Next.js, Motion et GSAP.

## Scripts utiles

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Déploiement sur Netlify

Le projet est prêt à être déployé sur Netlify avec la configuration du fichier `netlify.toml`.

Réglages recommandés :

- Framework : `Next.js`
- Build command : `npm run build`
- Node version : `20`

Netlify détectera automatiquement l'application Next.js et utilisera son runtime adapté.

## Stack

- Next.js App Router
- React
- Motion pour les animations React légères
- GSAP pour les séquences d'introduction et le parallax
- Netlify pour l'hébergement

## Structure

- `src/app` : routes et layout App Router
- `src/components` : composants UI
- `src/data` : contenu centralisé du site
- `public` : assets statiques
