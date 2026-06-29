# ChangePulse — Digital Change Readiness Studio

**L'outil de conduite du changement digital.**

ChangePulse aide une entreprise à évaluer la préparation de ses équipes face à un nouveau projet
numérique (portail RH, CRM, assistant IA, plateforme collaborative…), à identifier les freins à
l'adoption et à construire un plan d'accompagnement concret.

> 🧪 **Prototype indépendant**, présenté comme une démonstration. Les analyses sont **générées
> localement** à partir de scénarios et d'hypothèses pédagogiques — aucune API payante, aucune clé,
> aucun serveur externe, aucune donnée réelle.
>
> ⚠️ Les scores **ne sont pas** des évaluations RH réelles : ce sont des estimations pédagogiques
> basées sur des réponses simulées. ChangePulse n'évalue pas la performance individuelle et ne doit
> jamais servir à sanctionner des collaborateurs.

---

## ✨ Fonctionnalités

- **Vue d'ensemble** : KPIs, signal d'attention, préparation par équipe, projets récents, actions prioritaires.
- **Nouvelle évaluation** : parcours guidé en 4 étapes (projet → scénario → questionnaire de préparation → paramètres) avec un **questionnaire qui modifie réellement les scores**, puis animation de génération.
- **Moteur d'analyse local** : détection du scénario par mots-clés, 10 scores de préparation calculés à partir des réponses et des paramètres d'accompagnement.
- **Résultat** en 6 onglets :
  - **Synthèse** (6 indicateurs, recommandation, jauge, radar, forces / freins) ;
  - **Équipes** (carte de chaleur + panneau détaillé par équipe : points forts, freins, messages, formation) ;
  - **Risques et leviers** (matrice impact / probabilité interactive + leviers + priorité immédiate) ;
  - **Plan d'accompagnement** (4 piliers + visualisation animée avant / après accompagnement) ;
  - **Feuille de route** 30 / 60 / 90 jours + indicateurs de succès ;
  - **Rapport** de direction imprimable / exportable en PDF.
- **Mes projets** (recherche, filtres, CRUD, export JSON, LocalStorage), **Équipes** (page dédiée), **Démonstrations** (5), **Insights**, **Accompagnement responsable**, **Paramètres** (thème, animations, export/import JSON, préférences).

## 🛠️ Technologies

React · TypeScript · Vite · Tailwind CSS · lucide-react · Recharts · Framer Motion · LocalStorage.
Composants d'interface maison dans le style shadcn/ui, pour une démo 100 % autonome.

## 🚀 Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## ⚠️ Limites du prototype

- Les scores sont des **estimations pédagogiques** issues de réponses simulées — pas une enquête RH réelle.
- Pas de données personnelles, pas d'évaluation individuelle, pas de connexion à un SI.
- L'outil ne remplace pas le dialogue avec les équipes.

## 🔭 Améliorations possibles (version réelle)

- Brancher de **vraies enquêtes** de préparation (questionnaires anonymisés agrégés par équipe).
- Connecter une **API IA** pour analyser des verbatims et générer des recommandations contextualisées.
- Intégrer des **données d'adoption réelles** (taux d'activation, usage) pour boucler estimation → mesure.
- Espaces multi-projets, partage et export avancé.

---

### Phrase pour CV

« Conception d'un prototype d'aide à la conduite du changement permettant d'évaluer la préparation
des équipes face à un projet numérique, identifier les freins à l'adoption et générer un plan
d'accompagnement progressif. »

_Prototype réalisé dans un cadre pédagogique (recherche d'alternance en transformation digitale)._
