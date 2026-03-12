# POC Vibe Coding SIDO – Retour d'expérience

## 📋 Présentation du projet

Ce projet est un **POC (Proof of Concept)** de l'application **Contentieux SIDO – CXS**, une application de consultation des dossiers contentieux développée avec **Nuxt 3** et le design system **Lucie** (thème Klesia).

L'application permet de consulter (en lecture seule) les données métier des dossiers en contentieux depuis une base MySQL existante :

- 📁 **Dossiers contentieux** : Liste paginée avec recherche par SIREN
- 📅 **Échéanciers** : Associés à chaque dossier
- 📜 **Historique des échéances** : Détail de chaque échéance en modal

---

## ⏱️ Temps de réalisation

| Aspect                                 | Durée estimée |
| -------------------------------------- | ------------- |
| **Développement complet du POC**       | **~2 jours**  |
| Mise en place de l'architecture Nuxt 3 | ~2h           |
| Intégration des composants Lucie       | ~2h           |
| Développement des écrans               | ~8h           |
| Paramétrage des tables et colonnes     | ~4h           |
| Tests et ajustements                   | ~2h           |

---

## 🤖 Utilisation de Copilot

Ce POC a été développé en utilisant **une version diminuée de GitHub Copilot** (Copilot Chat) par rapport à celle qui sera disponible prochainement avec des fonctionnalités plus avancées.

> 💡 Malgré cette limitation, Copilot a permis des gains significatifs de productivité.

### ✅ Ce que Copilot a permis

- Génération rapide du boilerplate et de l'architecture
- Assistance efficace pour les composants Vue 3
- Aide précieuse pour les requêtes API et la connexion MySQL
- Suggestions pertinentes pour l'utilisation des composants Lucie

### 🚀 Avec la version complète de Copilot

- L'auto-complétion plus contextuelle
- La génération de tests unitaires
- La documentation automatique
- Les refactorings à grande échelle

---

## 📊 Projections et estimations

### Extrapolation pour des projets similaires

| Nombre d'écrans          | Temps estimé  | Remarques                             |
| ------------------------ | ------------- | ------------------------------------- |
| 1 écran (ce POC)         | ~2 jours      | Configuration initiale incluse        |
| **45 écrans similaires** | **~15 jours** | Économie d'échelle sur le paramétrage |
| 100 écrans               | ~30-35 jours  | Réutilisation maximale des patterns   |

> 📌 **Note** : Ces estimations tiennent compte de la réutilisation des composants, des layouts et des patterns établis lors de ce POC.

---

## 🎯 Points clés du développement

### ⏳ Ce qui a pris le plus de temps

Le **paramétrage des écrans** a représenté la majorité du temps de développement :

1. **Définition des colonnes des tables** (~30% du temps)
   - Configuration des en-têtes (`table-headers.ts`)
   - Formatage des données (dates, montants, statuts)
   - Gestion du tri et de la pagination
2. **Mapping des données API** (~25% du temps)
   - Correspondance entre les champs base de données et l'interface
   - Transformation des types pour l'affichage
3. **Personnalisation des modales et détails** (~20% du temps)
   - Layout des informations dans les modales
   - Affichage conditionnel selon les données

### 🔮 Impact pour les futurs projets (Sarcophage & Décommission)

Pour les projets de **sarcophage** et de **décommission** à venir, le constat est clair :

> 🔑 **Le paramétrage des écrans sera le gros du sujet.**

Cela implique :

- La définition précise des colonnes et de leur formatage
- L'adaptation des filtres et recherches par écran
- La configuration des actions et navigations spécifiques

L'architecture et les composants étant déjà en place, le travail sera principalement du paramétrage métier.

---

## ✅ Points positifs

### Utilisation du framework et de la librairie de composants

L'utilisation de notre stack technique a démontré son efficacité :

| Aspect                                       | Bénéfice                                            |
| -------------------------------------------- | --------------------------------------------------- |
| **Nuxt 3**                                   | Architecture claire, SSR ready, routing automatique |
| **Design System Lucie**                      | Composants prêts à l'emploi, cohérence visuelle     |
| **Thème Klesia**                             | Respect de la charte graphique sans effort          |
| **Composants LcTable, LcButton, LcModal...** | Gain de temps considérable                          |

### 🎨 Résultat obtenu

> ✨ **Un rendu propre et net en très peu de temps**

- Interface utilisateur cohérente et professionnelle
- Expérience utilisateur fluide (pagination, loading states, erreurs)
- Responsive et accessible grâce aux composants Lucie
- Maintenabilité assurée par la structure Nuxt 3

---

## 🏗️ Stack technique utilisée

| Élément         | Technologie                                |
| --------------- | ------------------------------------------ |
| Frontend        | Nuxt 3 (Vue 3)                             |
| Package Manager | pnpm                                       |
| Design System   | Lucie (`@projetlucie/lc-front-components`) |
| Thème           | Klesia (`@projetlucie/lc-front-theme`)     |
| Base de données | MySQL (lecture seule)                      |

---

## 📁 Structure du projet

```
├── pages/              # Routes et écrans
│   ├── index.vue       # Liste des dossiers
│   └── dossiers/       # Détails dossier/échéanciers
├── components/         # Composants réutilisables
├── server/api/         # API endpoints (Nitro)
├── types/              # Définitions TypeScript
├── utils/              # Fonctions utilitaires (formatters)
└── assets/css/         # Styles et thème
```

---

## 🎯 Conclusion

1. ✅ **Le Vibe Coding avec Copilot est efficace** – même avec une version limitée, le gain de productivité est notable.
2. ✅ **Nos outils internes fonctionnent très bien** – le framework Nuxt 3 combiné au design system Lucie permet d'obtenir des résultats professionnels rapidement.
3. ✅ **Le paramétrage sera le cœur du travail** – pour les projets de sarcophage et décommission, l'effort se concentrera sur la configuration métier des écrans plutôt que sur le développement technique.
4. ✅ **L'extrapolation est rassurante** – 45 écrans en ~15 jours est une estimation réaliste grâce à la réutilisation des patterns établis.

---

## 📝 Résumé

> Ce POC a été réalisé en environ **2 jours de développement** avec une version limitée de GitHub Copilot, démontrant déjà un gain de productivité significatif. L'utilisation de notre framework Nuxt 3 et de la librairie de composants Lucie nous a permis d'obtenir un **rendu propre et professionnel en très peu de temps**. Le constat principal est que **le paramétrage des écrans** (colonnes, formatage, mapping des données) représente la majeure partie du travail et constituera le cœur des efforts pour les futurs projets de sarcophage et décommission. En extrapolant, **45 écrans similaires prendraient environ 15 jours** grâce à la réutilisation des patterns établis. Avec la version complète de Copilot à venir, nous anticipons des gains encore plus importants.

---

_Document généré le 10 février 2026_
