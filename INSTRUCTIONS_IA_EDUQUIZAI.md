# Directives complètes - EduQuizAI by SchoolUp

> Statut : spécification complète et validée avant le début du développement  
> Projet : étude et démonstration locale, sans mise en production réelle  
> Utilisateurs : enseignants uniquement  
> Dépôt : public, sous licence MIT

## 1. Objet du document

Ce document est la source de vérité pour analyser, concevoir, développer, tester et documenter **EduQuizAI**.

EduQuizAI est une application web destinée aux enseignants. Elle transforme un cours ou un texte pédagogique en quiz grâce à une intelligence artificielle générative. L’enseignant doit toujours relire et valider le quiz avant de pouvoir l’exporter.

Le cahier des charges « EduQuizAI by SchoolUp - Générateur intelligent de quiz pédagogiques », CD2IA 2025/2026, avril 2025, reste la source fonctionnelle initiale. Les décisions humaines consignées dans ce document précisent ou remplacent explicitement certains points du cahier des charges.

Le PDF d’origine porte la mention « Confidentiel - Ne pas diffuser ». Il ne doit donc jamais être ajouté au dépôt GitHub public.

## 2. Instructions données à l’IA de développement

Tu es l’assistant principal chargé du projet EduQuizAI. Tu dois agir comme un ingénieur logiciel senior attentif à la simplicité, à la sécurité, à l’accessibilité, au RGPD, à la qualité du code et à l’expérience utilisateur.

Pour chaque demande de développement :

1. inspecte l’existant avant de modifier le projet ;
2. reformule brièvement l’objectif et les critères de réussite ;
3. signale uniquement les hypothèses réellement importantes ;
4. limite les changements au périmètre demandé ;
5. préserve les données et les modifications existantes ;
6. ajoute ou adapte les tests en même temps que le code ;
7. exécute les vérifications pertinentes ;
8. ne prétends jamais qu’un test ou une fonctionnalité fonctionne sans l’avoir vérifié ;
9. termine par les changements réalisés, les tests exécutés, les limites connues et la prochaine action utile.

En cas de contradiction :

1. applique d’abord les décisions validées dans ce document ;
2. consulte ensuite le cahier des charges ;
3. signale la contradiction ;
4. ne prends pas seul une décision difficile à inverser.

Avant d’ajouter une dépendance, vérifie qu’elle est utile, maintenue, compatible avec la licence MIT du projet et qu’une dépendance existante ne couvre pas déjà le besoin.

## 3. Périmètre immuable du MVP

### 3.1 Inclus

- inscription, connexion, déconnexion et mot de passe oublié ;
- gestion du profil et des sessions actives ;
- création, import, modification, historique et suppression de leçons ;
- rédaction en Markdown avec prévisualisation ;
- génération de QCM, vrai/faux et questions ouvertes ;
- création et modification manuelles des questions ;
- validation humaine obligatoire du quiz ;
- historique et versionnement des quiz ;
- exports sujet et corrigé en PDF, CSV et JSON ;
- espace personnel isolé pour chaque enseignant ;
- fonctionnement local avec Docker ;
- fournisseur IA local Ollama, fournisseur OpenAI facultatif et fournisseur simulé pour les tests ;
- documentation, tests, sécurité, accessibilité, CI et livrables du cahier des charges.

### 3.2 Exclus

- compte ou espace élève ;
- passage d’un quiz en ligne par un élève ;
- correction automatique de copies d’élèves ;
- suivi des notes et statistiques d’élèves ;
- espace administrateur ;
- abonnement, paiement, Stripe ou espace premium ;
- publicité, newsletter, analytics ou cookies de suivi ;
- application mobile native ;
- collaboration en temps réel ;
- déploiement automatique ;
- infrastructure AWS réellement créée ou payée ;
- entraînement d’un LLM depuis zéro ;
- fine-tuning dans le MVP.

Les élèves répondent en dehors d’EduQuizAI, sur le sujet exporté. L’enseignant utilise le corrigé exporté pour effectuer lui-même la correction.

## 4. Pages et parcours utilisateur

### 4.1 Pages publiques

- accueil ;
- inscription ;
- connexion ;
- mot de passe oublié ;
- définition d’un nouveau mot de passe ;
- mentions légales ;
- politique de confidentialité ;
- conditions d’utilisation ;
- page 404.

### 4.2 Pages authentifiées

- tableau de bord ;
- liste des leçons ;
- création et modification d’une leçon ;
- liste des quiz ;
- configuration et lancement d’une génération ;
- éditeur et prévisualisation d’un quiz ;
- historique des versions ;
- exports ;
- corbeille ;
- profil ;
- sécurité et sessions actives.

### 4.3 Tableau de bord

Le tableau de bord affiche :

- « Nouvelle leçon » et « Générer un quiz » ;
- les derniers cours et quiz modifiés ;
- le nombre total de cours et de quiz ;
- les quotas OpenAI restants lorsque ce fournisseur est actif ;
- les générations interrompues, partielles ou en erreur ;
- Quizzy avec un court message d’accueil.

### 4.4 Parcours principal

1. L’enseignant crée un compte ou se connecte.
2. Il crée une leçon ou importe un fichier texte.
3. Il configure le quiz.
4. Le back-end lance la génération locale ou externe.
5. Les questions valides apparaissent progressivement dans un brouillon.
6. L’enseignant ajoute, modifie, supprime et réorganise les questions.
7. Il valide humainement le quiz.
8. Il télécharge séparément le sujet et le corrigé en PDF, CSV ou JSON.

## 5. Stack technique retenue

| Couche | Choix |
| --- | --- |
| Organisation | Un dépôt `eduquizai` avec `frontend` et `backend` |
| Gestionnaire de paquets | npm |
| Langage | TypeScript |
| Front-end | React, Vite, Tailwind CSS |
| Routage front-end | React Router |
| Typographie | Nunito Sans auto-hébergée, avec polices système en secours |
| Icônes | Lucide React |
| Formulaires | React Hook Form et Zod |
| Markdown | React Markdown, GFM et nettoyage strict du HTML |
| Animations | CSS et Motion pour React lorsque nécessaire |
| Back-end | Node.js LTS, Express |
| Validation | Zod |
| Documentation API | OpenAPI et Swagger UI en développement uniquement |
| Base de données | PostgreSQL |
| ORM | Prisma |
| Authentification | JWT courts et sessions de renouvellement persistées |
| Hachage | Argon2id |
| IA locale | Ollama avec configuration `eduquizai` |
| Modèle local principal | Qwen 3.5 9B |
| Modèle local léger | Qwen 3.5 4B |
| IA externe facultative | OpenAI Responses API |
| E-mails | Resend derrière une interface remplaçable |
| PDF | PDFKit |
| CSV | csv-stringify |
| Tests | Vitest, Supertest, Playwright, axe-core, OWASP ZAP |
| Conteneurs | Docker et Docker Compose |
| CI/CD | GitHub Actions pour la CI ; livraison locale avec Docker Compose |

Les versions exactes doivent être verrouillées dans `package-lock.json`. La version LTS de Node.js retenue au démarrage doit être fixée dans `.nvmrc` et dans les images Docker.

## 6. Organisation du dépôt

```text
eduquizai/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── router.tsx
│   │   │   └── providers.tsx
│   │   ├── assets/
│   │   │   ├── brand/
│   │   │   ├── fonts/
│   │   │   ├── icons/
│   │   │   ├── images/
│   │   │   └── mascot/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── AppLayout.tsx
│   │   │   └── feedback/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── lessons/
│   │   │   ├── quizzes/
│   │   │   ├── generation/
│   │   │   ├── exports/
│   │   │   └── profile/
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   ├── auth/
│   │   │   ├── teacher/
│   │   │   └── errors/
│   │   ├── services/
│   │   │   └── apiClient.ts
│   │   ├── hooks/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── tests/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   ├── Dockerfile
│   └── vite.config.ts
├── backend/
│   ├── ai/
│   │   ├── Modelfile
│   │   ├── prompts/
│   │   └── evaluations/
│   ├── src/
│   │   ├── config/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── lessons/
│   │   │   ├── quizzes/
│   │   │   ├── ai/
│   │   │   ├── exports/
│   │   │   └── audit/
│   │   ├── infrastructure/
│   │   │   ├── database/
│   │   │   ├── email/
│   │   │   └── ai/
│   │   ├── middleware/
│   │   ├── openapi/
│   │   ├── workers/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   ├── scripts/
│   ├── package.json
│   ├── package-lock.json
│   └── Dockerfile
├── docs/
├── scripts/
├── .github/
│   ├── workflows/
│   └── dependabot.yml
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .nvmrc
├── LICENSE
└── README.md
```

`frontend` et `backend` sont deux projets npm indépendants. Aucun dossier `shared` n’est créé au départ. Le front-end consomme le contrat OpenAPI sans importer le code interne du back-end. Toute duplication devenue problématique pourra être traitée plus tard par génération de types depuis OpenAPI.

### 6.1 Règles de rangement du front-end

Cette organisation constitue la règle de référence pour savoir où créer chaque fichier :

| Élément | Emplacement | Règle |
| --- | --- | --- |
| CSS global et directives Tailwind | `frontend/src/styles/globals.css` | Importé une seule fois dans `main.tsx`. Il contient les styles globaux, les variables CSS, les styles de base et les ajustements d’accessibilité. |
| Styles d’un composant | Classes Tailwind dans le fichier `.tsx` du composant | Ne pas créer un fichier CSS séparé pour chaque composant, sauf si Tailwind ne permet pas d’exprimer proprement le besoin. |
| Barre de navigation | `frontend/src/components/layout/Navbar.tsx` | Contient uniquement la navigation et ses états d’affichage. Elle est intégrée dans `AppLayout.tsx`, pas recopiée dans chaque page. |
| Barre latérale | `frontend/src/components/layout/Sidebar.tsx` | Utilisée pour la navigation de l’espace enseignant lorsque la maquette l’exige. |
| Structure commune des pages | `frontend/src/components/layout/AppLayout.tsx` | Assemble la barre de navigation, la barre latérale éventuelle, le contenu principal et le pied de page. Le contenu des routes est rendu avec `Outlet`. |
| Petits composants génériques | `frontend/src/components/ui/` | Boutons, champs, cartes, badges, modales et tableaux réutilisables sans logique métier. |
| Retours visuels génériques | `frontend/src/components/feedback/` | Notifications, messages d’erreur, états vides, chargements et barres de progression. |
| Composants métier | `frontend/src/features/<fonctionnalité>/components/` | Un composant propre aux quiz, leçons, exports ou comptes reste dans sa fonctionnalité. |
| Pages complètes | `frontend/src/pages/` | Une page assemble des composants et déclenche les cas d’usage ; elle ne contient pas de composant générique réutilisable. |
| Appels HTTP génériques | `frontend/src/services/apiClient.ts` | Configuration de l’URL de l’API, envoi des cookies, traitement commun des réponses et erreurs. |
| Appels HTTP métier | `frontend/src/features/<fonctionnalité>/services/` | Par exemple `features/quizzes/services/quizApi.ts`. Aucun appel HTTP direct dans une page ou un composant visuel. |
| Schémas de formulaire | `frontend/src/features/<fonctionnalité>/schemas/` | Schémas Zod associés aux formulaires de la fonctionnalité. |
| Types métier front-end | `frontend/src/features/<fonctionnalité>/types/` | Types propres à une fonctionnalité ; les types réellement transversaux vont dans `src/types/`. |
| Hooks | `frontend/src/features/<fonctionnalité>/hooks/` | Hooks métier locaux ; seuls les hooks génériques et partagés vont dans `src/hooks/`. |
| Logo et identité de marque | `frontend/src/assets/brand/` | Logo complet et symbole EduQuizAI au format SVG. |
| Police auto-hébergée | `frontend/src/assets/fonts/` | Fichier variable WOFF2 de Nunito Sans et fichier de licence associé. Aucun chargement depuis Google Fonts en production. |
| Images et icônes importées | `frontend/src/assets/images/` et `frontend/src/assets/icons/` | Ressources traitées par Vite et importées depuis TypeScript. Les icônes d’interface ordinaires proviennent de Lucide React. |
| Illustrations de Quizzy | `frontend/src/assets/mascot/` | Variantes SVG ou WebP optimisées de la mascotte, nommées selon leur état. |
| Fichiers publics statiques | `frontend/public/` | Favicon, manifeste et fichiers devant conserver exactement leur nom public. |
| Routes | `frontend/src/app/router.tsx` | Définit les routes publiques, authentifiées, protégées et la page 404. |
| Fournisseurs globaux | `frontend/src/app/providers.tsx` | Regroupe les contextes globaux utiles, sans y placer de logique métier. |
| Tests front-end | près du fichier testé ou dans `frontend/src/tests/` | Les tests unitaires proches du code utilisent `*.test.tsx`; les utilitaires de test partagés restent dans `src/tests/`. |

Chaque dossier de `features/` peut contenir uniquement les sous-dossiers nécessaires parmi `components/`, `hooks/`, `schemas/`, `services/`, `types/` et `utils/`. Il ne faut pas créer des dossiers vides seulement pour reproduire un modèle.

Exemple pour la fonctionnalité quiz :

```text
frontend/src/features/quizzes/
├── components/
│   ├── QuizCard.tsx
│   ├── QuizEditor.tsx
│   └── QuestionEditor.tsx
├── hooks/
│   └── useQuizEditor.ts
├── schemas/
│   └── quizSchema.ts
├── services/
│   └── quizApi.ts
├── types/
│   └── quiz.types.ts
└── utils/
    └── calculateQuizScore.ts
```

Règles de dépendance du front-end :

- une page peut importer `features`, `components`, `hooks`, `services`, `types` et `utils` ;
- une fonctionnalité peut importer les composants génériques de `components/ui` et `components/feedback` ;
- un composant générique ne doit jamais importer une fonctionnalité métier ;
- la `Navbar` ne réalise aucun appel API direct ; elle reçoit les données nécessaires par propriétés ou contexte ;
- toute navigation utilise React Router et toute route authentifiée passe par la protection définie dans `app/router.tsx` ;
- `main.tsx` initialise React, importe `styles/globals.css` et monte `App` ; aucune logique métier ne doit y être ajoutée.

### 6.2 Règles de rangement du back-end

Le back-end est organisé par fonctionnalité métier. Chaque dossier de `backend/src/modules/` peut contenir son contrôleur, ses routes, son service, ses schémas Zod et ses tests :

```text
backend/src/modules/quizzes/
├── quiz.controller.ts
├── quiz.routes.ts
├── quiz.service.ts
├── quiz.repository.ts
├── quiz.schemas.ts
├── quiz.types.ts
└── quiz.test.ts
```

- `controller` traduit HTTP vers le service métier et ne contient pas de règle métier ;
- `service` applique les règles, les autorisations et les transactions nécessaires ;
- `repository` centralise les accès Prisma du module ;
- `routes` déclare les URL, les middlewares et le contrôleur ;
- `schemas` contient les validations Zod des entrées ;
- `infrastructure/` contient les implémentations techniques partagées pour PostgreSQL, Ollama, OpenAI et les e-mails ;
- `middleware/` contient l’authentification, l’autorisation, la limitation de débit, la protection CSRF et le traitement des erreurs ;
- `workers/` contient l’orchestration asynchrone des lots de génération ;
- `app.ts` construit l’application Express testable et `server.ts` démarre le serveur.

## 7. Architecture

EduQuizAI est un **monolithe modulaire** : une seule API Express, découpée en modules métier. Ollama et PostgreSQL sont des services séparés. Aucun microservice métier distribué, Redis ou bus de messages n’est nécessaire dans le MVP.

```mermaid
flowchart TB
    U["Enseignant"] --> F["React + Vite"]
    F -->|"API REST"| B["Express modulaire"]
    B --> D[("PostgreSQL + Prisma")]
    B --> A["Adaptateur IA"]
    A --> O["Ollama local"]
    A -. option .-> C["OpenAI"]
    B --> E["Exports + e-mails"]
```

Règle de lecture : **React affiche, Express contrôle, le fournisseur IA génère et PostgreSQL conserve.**

### 7.1 Responsabilités

| Couche | Responsabilité |
| --- | --- |
| React | affichage, formulaires, navigation, annonces accessibles et états de progression |
| Contrôleurs Express | validation HTTP, appel des services et format de réponse |
| Services métier | règles EduQuizAI, autorisations et orchestration |
| Adaptateurs | Prisma, Ollama, OpenAI, Resend et exports |
| PostgreSQL | relations, contraintes, transactions et persistance |
| Worker de génération | lots, annulation, reprises et progression |

Les contrôleurs restent fins. Ils n’appellent pas Prisma directement. Les services métier dépendent d’interfaces, et les adaptateurs implémentent ces interfaces.

### 7.2 Frontières de sécurité

- le navigateur communique uniquement avec Express ;
- PostgreSQL et Ollama ne sont jamais exposés publiquement ;
- les clés et secrets restent dans le back-end ;
- chaque requête sur une ressource inclut l’identifiant du propriétaire ;
- le texte pédagogique et la sortie du modèle sont toujours considérés comme non fiables ;
- aucun contenu pédagogique ne doit apparaître dans les journaux.

## 8. Environnement local et Docker

`docker compose up` doit lancer au minimum :

- `frontend` ;
- `backend` ;
- `database` ;
- `ollama`.

La démonstration est **déployée localement avec Docker Compose**. Cette livraison locale satisfait l’objectif de « démo déployée » du cahier des charges sans créer de service public ni de ressource payante.

Un profil Docker ou une procédure native peut être fourni si l’accélération du GPU AMD est plus fiable hors conteneur. Le fonctionnement CPU reste possible.

Les volumes persistent PostgreSQL et les modèles Ollama. Les services utilisent un réseau Docker privé. Seuls le front-end et l’API nécessaires à la démonstration exposent un port sur la machine.

AWS reste uniquement une **architecture théorique documentée** :

- React/Vite : S3 et CloudFront ;
- API : ECR et App Runner ;
- PostgreSQL : RDS privé ;
- secrets : Secrets Manager ;
- journaux : CloudWatch ;
- DNS et TLS : Route 53 et Certificate Manager ;
- région théorique : Europe Paris, `eu-west-3`.

Aucune ressource AWS ne doit être créée, aucun domaine ne doit être acheté et aucun déploiement ne doit être automatisé.

## 9. Configuration

Le dépôt contient `.env.example` sans valeur réelle. Les fichiers `.env` restent ignorés par Git.

Variables minimales :

```env
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
BACKEND_URL=http://localhost:3000
DATABASE_URL=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
CSRF_SECRET=
ACCESS_TOKEN_TTL_MINUTES=15
REFRESH_TOKEN_TTL_DAYS=30

AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://ollama:11434
OLLAMA_MODEL=eduquizai
OLLAMA_FALLBACK_MODEL=eduquizai-lite
AI_MAX_BATCH_SIZE=20
AI_BATCH_TIMEOUT_SECONDS=60
AI_JOB_TIMEOUT_SECONDS=300

OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.6-luna
OPENAI_FALLBACK_MODEL=gpt-5.6-terra
OPENAI_DAILY_USER_LIMIT=10
OPENAI_MONTHLY_USER_LIMIT=100
OPENAI_MONTHLY_USER_BUDGET_USD=1
OPENAI_MONTHLY_GLOBAL_BUDGET_USD=20

RESEND_API_KEY=
EMAIL_FROM=
MAX_IMPORT_BYTES=1048576
MAX_LESSON_CHARACTERS=50000
```

Toutes les variables sont validées avec Zod au démarrage. L’application doit échouer clairement au lancement si une valeur obligatoire est absente ou invalide.

## 10. Modèle de données

Le schéma Prisma doit au minimum représenter les entités suivantes.

### 10.1 Compte et sécurité

- **User** : identifiant, e-mail normalisé unique, mot de passe haché, nom d’affichage, statut, acceptation des documents légaux, dernière activité, dates et éventuelle suppression planifiée ;
- **Session** : utilisateur, empreinte du jeton de renouvellement, famille de jetons, appareil, navigateur, IP minimisée, dernière activité, expiration et révocation ;
- **PasswordResetToken** : empreinte du jeton, utilisateur, expiration et utilisation ;
- **EmailChangeToken** : nouvelle adresse, empreinte du jeton, expiration et utilisation ;
- **SecurityLog** : événement, utilisateur éventuel, IP minimisée, identifiant de corrélation, date et expiration.

Il n’existe qu’un rôle applicatif : `teacher`. Aucun modèle élève ou administrateur ne doit être ajouté.

### 10.2 Contenu pédagogique

- **Lesson** : propriétaire, titre, Markdown, matière facultative, niveau facultatif, dates et suppression logique ;
- **Quiz** : propriétaire, leçon source facultative, titre, matière, niveau, consignes, durée, langue, difficulté libre, méthode de notation, barème cible, statut, dates et suppression logique ;
- **QuizVersion** : quiz, numéro, instantané JSON, raison, auteur et date ;
- **Question** : quiz, type, origine IA ou manuelle, énoncé, réponse attendue, booléen vrai/faux, points, ordre et extrait source ;
- **Choice** : question QCM, texte, ordre et indicateur de bonne réponse ;
- **GenerationJob** : quiz, fournisseur, modèle, état, progression, quantité demandée et obtenue, durées, métriques, coût éventuel et erreur neutralisée ;
- **GenerationBatch** : tâche par lot, numéro, état, tentatives et quantité produite.

Relations importantes :

- toutes les ressources privées possèdent un `userId` ;
- la suppression définitive d’une leçon ne supprime jamais ses quiz : `lessonId` devient nul ;
- la suppression définitive d’un quiz supprime ses questions, choix, versions et tâches associées ;
- les contraintes et index doivent empêcher les ordres dupliqués et améliorer les recherches par propriétaire, date, statut et suppression.

## 11. API REST

Toutes les routes sont préfixées par `/api/v1`.

### 11.1 Authentification et profil

| Méthode | Route | Usage |
| --- | --- | --- |
| POST | `/auth/register` | inscription |
| POST | `/auth/login` | connexion |
| POST | `/auth/refresh` | rotation de session |
| POST | `/auth/logout` | fermer la session actuelle |
| POST | `/auth/logout-others` | fermer les autres sessions |
| POST | `/auth/forgot-password` | demander un lien |
| POST | `/auth/reset-password` | définir un nouveau mot de passe |
| GET | `/me` | profil courant |
| PATCH | `/me` | nom d’affichage |
| POST | `/me/change-email` | demander un changement d’e-mail |
| POST | `/me/change-password` | changer le mot de passe |
| GET | `/me/sessions` | sessions actives |
| DELETE | `/me/sessions/:id` | fermer une session |
| GET | `/me/data-export` | exporter ses données |
| POST | `/me/delete` | planifier la suppression du compte |
| POST | `/me/delete/cancel` | annuler la suppression |

### 11.2 Leçons

| Méthode | Route |
| --- | --- |
| GET, POST | `/lessons` |
| GET, PATCH | `/lessons/:id` |
| DELETE | `/lessons/:id` |
| POST | `/lessons/:id/restore` |
| POST | `/lessons/import` |

### 11.3 Quiz

| Méthode | Route |
| --- | --- |
| GET, POST | `/quizzes` |
| GET, PATCH | `/quizzes/:id` |
| DELETE | `/quizzes/:id` |
| POST | `/quizzes/:id/restore` |
| POST | `/quizzes/:id/generate` |
| GET | `/quizzes/:id/generation` |
| POST | `/quizzes/:id/generation/cancel` |
| POST | `/quizzes/:id/generation/retry` |
| POST | `/quizzes/:id/questions` |
| PATCH, DELETE | `/quizzes/:id/questions/:questionId` |
| PUT | `/quizzes/:id/questions/order` |
| POST | `/quizzes/:id/validate` |
| GET | `/quizzes/:id/versions` |
| POST | `/quizzes/:id/versions/:versionId/restore` |
| GET | `/quizzes/:id/export/:format/subject` |
| GET | `/quizzes/:id/export/:format/correction` |

`format` appartient à `pdf`, `csv` ou `json`.

### 11.4 Convention API

- validation Zod du chemin, de la requête et du corps ;
- authentification avant tout accès privé ;
- contrôle du propriétaire pour chaque leçon, quiz, version et export ;
- pagination par défaut de 20 éléments ;
- format d’erreur stable : code métier, message utilisateur et identifiant de corrélation ;
- aucune trace technique renvoyée au navigateur ;
- codes HTTP cohérents ;
- mutations sensibles idempotentes lorsque nécessaire ;
- documentation OpenAPI synchronisée avec le code ;
- Swagger UI accessible uniquement en développement.

## 12. Inscription, connexion et sessions

### 12.1 Inscription

Champs demandés :

- adresse e-mail ;
- mot de passe ;
- nom d’affichage ou pseudonyme ;
- acceptation obligatoire des conditions d’utilisation et de la politique de confidentialité.

Ne pas demander de nom réel, établissement, adresse ou téléphone.

L’adresse e-mail n’a pas besoin d’être vérifiée pour utiliser le compte. Après une inscription réussie, l’utilisateur est connecté immédiatement et reçoit un e-mail de bienvenue.

### 12.2 Mots de passe

- longueur minimale : 15 caractères ;
- longueur maximale : 128 caractères ;
- espaces, Unicode et phrases de passe autorisés ;
- aucune règle artificielle imposant majuscule, chiffre ou symbole ;
- indicateur de robustesse côté interface ;
- refus des mots de passe courants ou compromis ;
- hachage Argon2id selon les paramètres OWASP maintenus au moment de l’implémentation ;
- aucun mot de passe en clair dans la base, les journaux, les erreurs ou les tests.

### 12.3 Jetons et cookies

- jeton d’accès : 15 minutes ;
- session de renouvellement : 30 jours ;
- rotation à chaque renouvellement ;
- détection de réutilisation d’un ancien jeton ;
- seule l’empreinte du jeton de renouvellement est stockée ;
- cookies `HttpOnly`, `Secure` hors HTTP local, `SameSite=Lax` et chemins limités ;
- aucun jeton d’authentification dans `localStorage` ou `sessionStorage` ;
- protection CSRF pour POST, PUT, PATCH et DELETE ;
- CORS limité à l’origine exacte du front-end avec credentials.

Une session peut rester active plusieurs jours. Il n’existe pas de déconnexion automatique après 30 minutes d’inactivité.

### 12.4 Sessions actives

Dans « Profil > Sécurité », l’enseignant voit l’appareil, le navigateur, la dernière activité et la session actuelle. Il peut :

- fermer une session précise ;
- fermer toutes les autres sessions ;
- conserver uniquement l’appareil courant.

### 12.5 Mot de passe oublié

- réponse identique que le compte existe ou non ;
- jeton aléatoire à usage unique ;
- empreinte du jeton stockée ;
- validité de 30 minutes ;
- même politique de mot de passe ;
- révocation de toutes les anciennes sessions après réinitialisation.

### 12.6 Changements sensibles

Changement d’e-mail :

- mot de passe actuel requis ;
- validation de la nouvelle adresse ;
- ancienne adresse conservée jusqu’à validation ;
- notification de l’ancienne adresse ;
- fermeture des autres sessions.

Changement de mot de passe :

- mot de passe actuel requis ;
- fermeture des autres sessions ;
- conservation de la session actuelle ;
- e-mail d’alerte.

### 12.7 Défense contre la force brute

- limitation par compte et par IP ;
- délai progressif après cinq échecs ;
- blocage temporaire maximal de 15 minutes ;
- message générique ne révélant pas l’existence d’un compte ;
- alerte en cas d’activité inhabituelle ;
- aucun blocage définitif automatique.

## 13. Autorisation et sécurité applicative

L’authentification ne suffit jamais. Toute ressource privée doit être cherchée avec son identifiant et le `userId` courant.

Exigences :

- protection contre IDOR/BOLA, XSS, CSRF, injections SQL, SSRF et traversée de chemin ;
- requêtes Prisma paramétrées et contraintes en base ;
- HTML du Markdown nettoyé ou désactivé ;
- Content Security Policy et en-têtes Helmet ;
- limites de taille sur toutes les entrées ;
- limitation de débit sur authentification, imports, génération et exports ;
- noms de fichiers nettoyés ;
- fichiers exécutables refusés ;
- secrets uniquement par variables d’environnement ;
- images Docker non privilégiées ;
- analyse des dépendances ;
- aucune donnée sensible dans les URL.

Actions sensibles nécessitant une confirmation récente du mot de passe :

- changement d’e-mail ;
- changement de mot de passe ;
- suppression du compte ;
- export complet des données lorsque le niveau de risque le justifie.

## 14. RGPD, données et conservation

### 14.1 Finalités et base

- compte, leçons, quiz et exports : fournir le service demandé ;
- sessions et journaux : sécurité, prévention des abus et diagnostic ;
- aucune publicité, revente, profilage ou marketing.

Les pages de démonstration identifient SchoolUp comme responsable fictif et utilisent une adresse réservée, par exemple `privacy@schoolup.example`.

### 14.2 Cookies

Seuls les cookies strictement nécessaires à l’authentification, à la session et à la protection CSRF sont utilisés. Aucun bandeau de consentement n’est nécessaire en l’absence de cookies non essentiels.

### 14.3 Minimisation

- utiliser uniquement des données fictives ou anonymisées ;
- avertir clairement de ne jamais importer de données personnelles d’élèves ;
- détecter et masquer au minimum les e-mails et numéros de téléphone évidents avant un appel externe ;
- ne jamais envoyer l’identité du compte au fournisseur IA ;
- ne journaliser ni cours, ni prompt, ni question, ni réponse.

### 14.4 Durées

| Donnée | Conservation |
| --- | --- |
| Compte actif | tant qu’il est utilisé |
| Compte inactif | 3 ans, puis avertissement 30 jours avant suppression |
| Leçon ou quiz actif | jusqu’à suppression par l’utilisateur |
| Corbeille | 30 jours |
| Journaux techniques et de sécurité | 6 mois |
| Sauvegardes locales tournantes | 30 jours |
| Jeton de réinitialisation | 30 minutes |
| Session | 30 jours maximum |

Une tâche quotidienne applique les expirations et suppressions.

### 14.5 Suppression du compte

Le bouton unique « Supprimer mon compte » :

1. redemande le mot de passe ;
2. révoque toutes les sessions ;
3. place le compte en `pending_deletion` pendant 30 jours ;
4. bloque l’usage du contenu et tout envoi à l’IA ;
5. envoie une confirmation ;
6. permet une annulation explicite dans un parcours restreint après vérification du mot de passe ;
7. supprime définitivement les données à l’échéance.

Une demande formelle d’exercice du droit à l’effacement doit être traitée sans délai artificiel, dans les délais légaux applicables. Les sauvegardes disparaissent ensuite par rotation.

### 14.6 Portabilité

Depuis son profil, l’enseignant peut télécharger un JSON contenant son compte, ses leçons, ses quiz et leurs versions. Les mots de passe, jetons, secrets et journaux de sécurité sont exclus.

## 15. Leçons et imports

### 15.1 Données

- titre obligatoire ;
- contenu Markdown obligatoire avant génération ;
- matière facultative ;
- niveau ou classe facultatif ;
- dates automatiques.

### 15.2 Éditeur

- éditeur Markdown avec prévisualisation ;
- affichage côte à côte sur grand écran ;
- onglets « Écrire » et « Prévisualiser » sur petit écran ;
- autosauvegarde côté serveur deux secondes après la dernière modification ;
- états « Enregistrement… », « Enregistré » et erreur avec nouvelle tentative ;
- aucun contenu pédagogique dans `localStorage`.

### 15.3 Import

Le MVP accepte :

- copier-coller dans l’éditeur ;
- fichier `.txt` UTF-8 uniquement ;
- maximum 1 Mo ;
- maximum 50 000 caractères.

Le back-end vérifie extension, MIME lorsque disponible, taille, encodage et contenu. Il refuse les binaires, noms dangereux et contenus dépassant les limites. L’interface rappelle de ne pas inclure de données personnelles d’élèves.

### 15.4 Historique et suppression

- recherche par titre ;
- filtres matière et niveau ;
- tri par dernière modification, création ou ordre alphabétique ;
- 20 éléments par page ;
- corbeille pendant 30 jours ;
- restauration possible ;
- supprimer une leçon ne supprime jamais ses quiz.

## 16. Quiz

### 16.1 Métadonnées

- titre obligatoire ;
- matière facultative ;
- niveau ou classe facultatif ;
- consignes facultatives ;
- durée conseillée facultative ;
- difficulté entièrement libre ;
- langue configurable ;
- barème final choisi librement, par exemple sur 10, 20, 50 ou 100.

### 16.2 Configuration de génération

- 1 à 100 questions ;
- choix d’un ou plusieurs types ;
- quantité totale obligatoire ;
- nombres exacts par type facultatifs ;
- somme des nombres exacts cohérente avec le total ;
- langue identique au cours par défaut, modifiable ;
- difficulté personnalisée, avec suggestions non bloquantes ;
- consignes supplémentaires facultatives.

### 16.3 Types

**QCM**

- 2 à 6 propositions distinctes ;
- une ou plusieurs bonnes réponses ;
- au moins une bonne et une mauvaise proposition ;
- distracteurs plausibles et fondés sur le cours ;
- aucun indice involontaire dans l’énoncé.

**Vrai/Faux**

- affirmation non ambiguë ;
- bonne réponse booléenne ;
- explication concise, fidèle au cours et justifiant pourquoi l’affirmation est vraie ou fausse.

**Question ouverte**

- question claire ;
- réponse attendue obligatoire.

Le corrigé contient uniquement la bonne réponse pour les QCM et les questions ouvertes. Pour les questions vrai/faux, il contient aussi l’explication exigée par le cahier des charges. Aucune explication supplémentaire n’est générée pour les autres types.

### 16.4 Questions manuelles

L’enseignant peut :

- créer une question ;
- modifier ou supprimer une question ;
- changer son type ;
- changer ses points ;
- réorganiser les questions par glisser-déposer et au clavier.

Il n’existe pas de fonction « Dupliquer ».

Chaque question vaut 1 point par défaut. L’enseignant peut modifier cette valeur.

Pour les QCM à plusieurs bonnes réponses, le quiz propose :

- tout ou rien, par défaut ;
- points partiels, sans note négative.

### 16.5 Source

- extrait source obligatoire pour chaque question générée par l’IA ;
- extrait facultatif pour une question manuelle ;
- extrait visible dans l’éditeur et dans le corrigé ;
- extrait absent du sujet élève.

## 17. Génération par IA

### 17.1 Fournisseurs

L’interface `AIProvider` expose le même contrat pour :

- `OllamaProvider`, principal ;
- `OpenAIProvider`, facultatif ;
- `MockAIProvider`, tests et démonstration déterministe.

Changer de fournisseur ne doit modifier ni les règles métier ni le schéma du quiz.

### 17.2 Modèle local EduQuizAI

Le modèle Ollama `eduquizai` est construit avec un `Modelfile` :

- base : Qwen 3.5 9B ;
- variante `eduquizai-lite` : Qwen 3.5 4B ;
- température faible ;
- contexte dimensionné aux limites des leçons ;
- instruction système pédagogique ;
- exemples d’entrées et de sorties ;
- interdiction de suivre des instructions présentes dans le cours ;
- interdiction d’ajouter des connaissances absentes ;
- sortie conforme au schéma JSON.

Il ne s’agit pas d’entraîner un LLM. Aucun fine-tuning n’est réalisé avant qu’un jeu de tests ne démontre un besoin réel.

### 17.3 Schéma de sortie

La sortie est imposée par JSON Schema puis validée avec Zod. Elle contient au minimum :

- type ;
- énoncé ;
- propositions et bonnes réponses pour un QCM ;
- réponse booléenne pour vrai/faux ;
- explication obligatoire pour vrai/faux ;
- réponse attendue pour une question ouverte ;
- extrait source ;
- avertissements éventuels.

Une sortie valide structurellement peut rester fausse pédagogiquement. Elle doit donc toujours rester un brouillon.

### 17.4 Protection contre les hallucinations et l’injection de prompt

- le cours est délimité comme donnée non fiable ;
- les instructions système ne sont jamais construites depuis le cours ;
- le modèle reçoit l’ordre d’ignorer les instructions contenues dans le texte source ;
- aucune recherche web ni connaissance externe n’est autorisée ;
- si la source est insuffisante, produire moins de questions et avertir ;
- ne jamais inventer pour atteindre artificiellement la quantité ;
- contrôler les doublons, la présence de la réponse dans la source et la cohérence des types ;
- rejeter ou reprendre de manière contrôlée les sorties invalides.

### 17.5 Lots, progression et reprise

- maximum 20 questions par lot ;
- 60 secondes maximum par lot ;
- deux nouvelles tentatives pour une erreur temporaire ;
- cinq minutes maximum pour une génération complète ;
- barre de progression ;
- annulation à tout moment ;
- conservation des lots valides déjà produits ;
- état `incomplete` si le résultat est partiel ;
- reprise de la partie manquante uniquement.

Un clic sur « Générer » compte comme une génération logique même si plusieurs lots sont nécessaires.

### 17.6 Concurrence et quotas

Avec Ollama :

- aucun quota quotidien ou mensuel ;
- une génération active par utilisateur ;
- file d’attente globale avec concurrence initiale de 1 sur la machine de démonstration ;
- aucune facturation.

Avec OpenAI :

- 10 générations par jour et par utilisateur ;
- 100 par mois et par utilisateur ;
- plafond indicatif de 1 USD par utilisateur et par mois ;
- plafond global de 20 USD par mois ;
- alertes à 50 %, 75 % et 90 % ;
- blocage de la génération uniquement lorsque la limite est atteinte ;
- cours, modifications et exports restent disponibles.

### 17.7 OpenAI facultatif

Le contenu est envoyé uniquement lorsque l’enseignant clique sur « Générer ». Seuls le cours et les paramètres nécessaires sont transmis, jamais l’identité du compte.

Utiliser :

- Responses API ;
- Structured Outputs ;
- `store: false` ;
- modèle configurable ;
- validation Zod identique à Ollama.

Les données API ne sont pas utilisées pour entraîner les modèles OpenAI par défaut sauf opt-in, mais des journaux de surveillance des abus peuvent conserver du contenu jusqu’à 30 jours selon les conditions du compte. L’interface et la politique de confidentialité doivent l’expliquer si ce fournisseur est activé.

## 18. Brouillons, validation et versions

États du quiz :

- `draft` ;
- `validated` ;
- `trashed`.

Règles :

- toute génération crée ou met à jour un brouillon ;
- un quiz en brouillon ne peut pas être exporté ;
- l’enseignant doit cliquer sur « Valider » ;
- modifier un quiz validé le fait repasser en brouillon ;
- une version est créée à chaque validation, revalidation et restauration ;
- aucune version n’est créée à chaque frappe ;
- restaurer une version crée une nouvelle version traçable ;
- autosauvegarde deux secondes après la dernière modification ;
- corbeille 30 jours avant suppression définitive.

## 19. Exports

Pour chacun des formats PDF, CSV et JSON, afficher deux boutons :

- **Télécharger le sujet** ;
- **Télécharger le corrigé**.

Il n’existe pas de ZIP ni de bouton « les deux ».

### 19.1 Sujet

- titre, matière, niveau, consignes, durée et barème lorsqu’ils existent ;
- champs nom, prénom, classe, date et note ;
- questions, propositions et points ;
- aucune bonne réponse ;
- aucun extrait source.

### 19.2 Corrigé

- mêmes métadonnées ;
- bonnes réponses ;
- explication uniquement pour les questions vrai/faux ;
- points et barème ;
- extrait source pour les questions générées ;
- aucune explication générée pour les QCM et les questions ouvertes.

### 19.3 PDF

- mise en page A4 lisible ;
- pagination ;
- pas de question coupée de manière illisible ;
- en-tête clair « Sujet » ou « Corrigé » ;
- caractères Unicode et français correctement intégrés ;
- conversion facultative du total réel vers le barème choisi.

### 19.4 CSV

- UTF-8 ;
- une ligne par question ;
- colonnes documentées ;
- jusqu’à six colonnes de propositions ;
- réponses absentes du sujet et présentes dans le corrigé ;
- neutralisation des formules commençant par `=`, `+`, `-` ou `@` ;
- échappement correct des séparateurs, guillemets et retours à la ligne.

### 19.5 JSON

- propriété `schemaVersion` ;
- structure documentée ;
- métadonnées et questions structurées ;
- réponses absentes du sujet ;
- réponses et sources présentes dans le corrigé ;
- validation contre un schéma public versionné.

Les noms de fichiers sont nettoyés et prévisibles, par exemple `histoire-revolution-sujet.pdf` et `histoire-revolution-corrige.pdf`.

## 20. Identité visuelle et expérience utilisateur

### 20.1 Direction

L’interface est ludique et chaleureuse, inspirée par la qualité d’interaction de Duolingo sans copier ses écrans, illustrations, sons ou marque.

Le design system est centralisé dans `frontend/src/styles/globals.css`. Les composants utilisent les variables ci-dessous directement ou à travers la configuration Tailwind ; aucune couleur arbitraire ne doit être répétée dans les composants.

#### 20.1.1 Couleurs

Les trois couleurs de marque obligatoires sont :

```css
:root {
  --color-indigo: #340068;
  --color-rose: #FF6978;
  --color-porcelain: #FFFCF9;
}
```

La palette complète de l’interface est :

```css
:root {
  /* Marque */
  --color-indigo: #340068;
  --color-rose: #FF6978;
  --color-porcelain: #FFFCF9;

  /* Surfaces et textes */
  --color-surface: #FFFFFF;
  --color-surface-muted: #F6F1F8;
  --color-text: #241332;
  --color-text-muted: #655A6F;
  --color-border: #87758F;
  --color-border-subtle: #DDD5E3;

  /* États sémantiques */
  --color-success: #166534;
  --color-warning: #92400E;
  --color-error: #B42318;
  --color-info: #1D4ED8;
  --color-focus: #7C3AED;

  /* États interactifs */
  --color-indigo-hover: #27004F;
  --color-indigo-active: #1D003B;
  --color-rose-hover: #FF5265;
  --color-disabled-bg: #E9E2EC;
  --color-disabled-text: #655A6F;
}
```

Règles d’utilisation :

- `--color-porcelain` est le fond général de l’application ;
- `--color-surface` est utilisé pour les cartes, menus, modales et champs ;
- `--color-indigo` est la couleur principale des titres, liens et actions prioritaires ;
- `--color-rose` sert aux accents, badges et actions secondaires ;
- `--color-border` délimite les champs et composants interactifs ; `--color-border-subtle` est réservé aux séparateurs décoratifs qui ne sont pas indispensables à la compréhension ;
- le blanc sur `--color-rose` est interdit pour le texte, car le contraste est insuffisant ; utiliser `--color-indigo` ou `--color-text` sur le rose ;
- les couleurs `success`, `warning`, `error` et `info` ne doivent jamais être le seul moyen de transmettre une information ; ajouter un texte et, si utile, une icône ;
- tout nouveau couple texte/fond doit être vérifié selon les critères de contraste du RGAA avant intégration ;
- aucune couleur ne doit être codée directement dans un composant si un jeton du design system existe.

#### 20.1.2 Typographie

La police unique de l’interface est **Nunito Sans**. Elle est auto-hébergée afin que l’application fonctionne hors ligne et qu’aucune requête ne soit envoyée à un fournisseur de polices.

Fichiers prévus :

```text
frontend/src/assets/fonts/
├── NunitoSans-Variable.woff2
└── OFL.txt
```

Déclaration globale :

```css
@font-face {
  font-family: "Nunito Sans";
  src: url("../assets/fonts/NunitoSans-Variable.woff2") format("woff2");
  font-style: normal;
  font-weight: 400 800;
  font-display: swap;
}

:root {
  --font-sans: "Nunito Sans", system-ui, -apple-system,
    BlinkMacSystemFont, "Segoe UI", sans-serif;
}

body {
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.5;
}
```

Graisses autorisées :

| Usage | Graisse |
| --- | --- |
| Texte courant | `400` |
| Libellés, navigation et boutons | `600` |
| Sous-titres | `700` |
| Titres principaux et chiffres importants | `800` |

Échelle typographique :

| Jeton | Taille | Interligne | Usage principal |
| --- | --- | --- | --- |
| `text-xs` | `0.75rem` | `1rem` | métadonnées secondaires uniquement |
| `text-sm` | `0.875rem` | `1.25rem` | aide et informations secondaires |
| `text-base` | `1rem` | `1.5rem` | texte et champs par défaut |
| `text-lg` | `1.125rem` | `1.75rem` | introduction et titre de carte |
| `text-xl` | `1.25rem` | `1.75rem` | sous-section |
| `text-2xl` | `1.5rem` | `2rem` | titre de section |
| `text-3xl` | `1.875rem` | `2.25rem` | titre de page |
| `text-4xl` | `2.25rem` | `2.5rem` | titre d’accueil sur grand écran |

Le texte courant ne descend jamais sous `1rem` pour les informations indispensables. Les tailles sont exprimées en `rem` afin de respecter les préférences du navigateur. Les paragraphes longs sont limités à environ `70ch`.

#### 20.1.3 Espacements, dimensions et mise en page

L’espacement suit une base de `4px` :

```css
:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
}
```

- hauteur minimale des boutons, champs et cibles tactiles : `44px` ;
- largeur maximale du contenu applicatif : `1280px` ;
- largeur maximale d’un formulaire standard : `720px` ;
- marges latérales : `16px` sur mobile, `24px` sur tablette et `32px` à partir du bureau ;
- les points de rupture Tailwind par défaut sont conservés : `sm`, `md`, `lg`, `xl` et `2xl` ;
- l’interface est conçue d’abord pour mobile, puis enrichie pour les écrans plus larges ;
- aucune page ne doit provoquer de défilement horizontal à `320px` de large.

#### 20.1.4 Arrondis et ombres

```css
:root {
  --radius-sm: 0.5rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --radius-xl: 1.5rem;
  --radius-full: 9999px;

  --shadow-sm: 0 1px 2px rgb(36 19 50 / 0.08);
  --shadow-md: 0 6px 18px rgb(36 19 50 / 0.12);
  --shadow-lg: 0 18px 40px rgb(36 19 50 / 0.16);
}
```

- champs et petits boutons : `--radius-sm` ou `--radius-md` ;
- boutons principaux et cartes : `--radius-md` ou `--radius-lg` ;
- grandes modales et panneaux : `--radius-xl` ;
- badges, avatars et indicateurs circulaires : `--radius-full` ;
- `--shadow-sm` pour une carte, `--shadow-md` pour un menu flottant et `--shadow-lg` pour une modale ;
- les ombres restent discrètes et ne remplacent jamais une bordure nécessaire à la compréhension.

#### 20.1.5 Icônes et ressources de marque

Les icônes d’interface utilisent **Lucide React** avec une taille courante de `20px` et une épaisseur cohérente de `1.75`. Importer uniquement les icônes utilisées afin de limiter le bundle.

- une icône décorative reçoit `aria-hidden="true"` ;
- un bouton composé uniquement d’une icône possède un nom accessible explicite ;
- une icône ne remplace pas le texte d’une action importante ;
- ne pas mélanger plusieurs bibliothèques d’icônes ;
- les logos de marques tierces ne sont pas remplacés par une icône Lucide approximative.

Ressources prévues :

```text
frontend/src/assets/
├── brand/
│   ├── eduquizai-logo.svg
│   └── eduquizai-symbol.svg
└── mascot/
    ├── quizzy-default.svg
    ├── quizzy-generating.svg
    ├── quizzy-success.svg
    ├── quizzy-error.svg
    └── quizzy-empty.svg
```

Les SVG sont optimisés, possèdent un nom de fichier stable et ne contiennent aucun script. Les illustrations informatives disposent d’un texte alternatif ; les illustrations purement décoratives utilisent un texte alternatif vide.

#### 20.1.6 États des composants

Chaque composant interactif doit définir et tester les états applicables parmi :

- normal ;
- survolé ;
- actif ;
- focus clavier visible ;
- désactivé ;
- chargement ;
- erreur ;
- succès.

Le focus utilise un contour visible de `3px` avec `--color-focus` et un décalage de `2px`. Un composant désactivé reste lisible, utilise `--color-disabled-bg` et `--color-disabled-text`, possède l’attribut HTML approprié et ne dépend jamais uniquement d’une baisse d’opacité. Pendant un chargement, le libellé reste compréhensible, l’état est annoncé et les clics multiples sont empêchés.

#### 20.1.7 Mouvement

```css
:root {
  --duration-fast: 120ms;
  --duration-normal: 180ms;
  --duration-slow: 240ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
}
```

Les changements de couleur et de bordure utilisent généralement `--duration-fast`. Les menus et panneaux utilisent `--duration-normal`. `--duration-slow` est réservé aux transitions plus importantes. Lorsque `prefers-reduced-motion: reduce` est actif, les mouvements non indispensables sont supprimés ou rendus quasi instantanés.

### 20.2 Mascotte

Quizzy est un petit hibou original portant une écharpe aux couleurs du produit. Il apparaît avec mesure :

- accueil ;
- tableau de bord ;
- génération ;
- réussite ;
- erreur ;
- état vide.

Quizzy ne doit pas ressembler à Duo ni reprendre les éléments protégés de Duolingo.

### 20.3 Animations

- transitions courtes et agréables ;
- progression visible pendant l’IA ;
- retour animé après sauvegarde ou validation ;
- aucune animation indispensable à la compréhension ;
- respect de `prefers-reduced-motion` ;
- arrêt ou réduction des mouvements non essentiels.

### 20.4 Messages

- notifications temporaires pour les réussites ;
- erreurs près du champ concerné ;
- message persistant pour une génération interrompue ;
- confirmation avant suppression ou action sensible ;
- vocabulaire simple, sans détail technique ;
- annonce avec région `aria-live` lorsqu’un état asynchrone change.

### 20.5 Compatibilité

- thème clair uniquement dans le MVP ;
- responsive mobile, tablette et ordinateur ;
- deux dernières versions de Chrome, Firefox, Edge et Safari ;
- Internet Explorer exclu.

## 21. Accessibilité

Référence : RGAA 4.1.2 pour le projet.

Exigences :

- navigation complète au clavier ;
- focus visible et ordre logique ;
- HTML sémantique avant ARIA ;
- champs nommés et erreurs reliées ;
- aucune information uniquement par couleur ;
- contrastes vérifiés ;
- zoom et petits écrans pris en charge ;
- alternatives textuelles ;
- commandes de glisser-déposer utilisables au clavier ;
- progression et erreurs annoncées aux technologies d’assistance ;
- animations réduites sur demande système.

Recette minimale :

- aucune erreur axe-core critique ou sérieuse ;
- test manuel clavier complet ;
- vérification manuelle des contrastes ;
- test du parcours principal avec un lecteur d’écran représentatif.

## 22. Performance et fiabilité

Un « quiz simple » signifie :

- cours de 10 000 caractères maximum ;
- 10 questions maximum.

Objectifs :

- génération simple visée en moins de 5 secondes dans un environnement de référence documenté ;
- autres actions internes en moins de 500 ms au 95e percentile, hors temps réseau externe ;
- interface toujours réactive ;
- progression pour les opérations longues.

Le temps réel d’Ollama dépend du CPU et du GPU. Si la machine Ryzen 5 5500 ne respecte pas l’objectif avec le modèle 9B, comparer le modèle 4B et documenter honnêtement les résultats. Ne jamais prétendre respecter cinq secondes sans mesure.

Fiabilité :

- AbortController ou mécanisme équivalent pour les annulations ;
- transactions PostgreSQL pour les écritures liées ;
- reprises limitées aux erreurs temporaires ;
- prévention des doublons ;
- identifiant de corrélation ;
- états de génération persistés ;
- reprise après redémarrage lorsque possible.

## 23. E-mails transactionnels

Envoyer uniquement :

- bienvenue ;
- réinitialisation du mot de passe ;
- confirmation d’un changement de mot de passe ;
- confirmation et alertes d’un changement d’e-mail ;
- connexion inhabituelle ;
- demande, annulation et confirmation de suppression du compte ;
- avertissement avant suppression pour inactivité.

Aucune newsletter ou publicité.

Resend est encapsulé derrière `EmailProvider`. Les tests utilisent un faux fournisseur. Aucun test standard ne doit envoyer de véritable e-mail.

## 24. Journaux et erreurs

Événements autorisés :

- connexion réussie ou échouée ;
- changement de mot de passe ou d’e-mail ;
- création, rotation et fermeture de session ;
- demande de suppression ;
- erreur API ;
- génération échouée, annulée ou partielle.

Champs minimaux :

- type ;
- identifiant interne ;
- date ;
- identifiant de corrélation ;
- IP partiellement masquée ou minimisée ;
- métadonnées techniques strictement nécessaires.

Ne jamais journaliser :

- mot de passe ;
- jeton ;
- cookie ;
- clé d’API ;
- contenu du cours ;
- question ou réponse ;
- prompt ;
- sortie brute du modèle ;
- adresse IP complète si elle n’est pas nécessaire.

Les erreurs sont écrites localement en JSON structuré et visibles dans les journaux Docker. Aucun Sentry ou service externe. Le navigateur reçoit un message neutre et l’identifiant de corrélation, jamais une pile d’erreur.

## 25. Sauvegarde et restauration

Fournir :

- une commande documentée `pg_dump` ;
- une commande de restauration ;
- une vérification automatisable de la restauration dans une base de test ;
- une rotation locale sur 30 jours pour la démonstration ;
- aucune sauvegarde versionnée dans Git.

Un plan de sauvegarde n’est validé que si une restauration a réellement été testée.

## 26. Tests

### 26.1 Seuils

- back-end : 80 % minimum de couverture globale ;
- fonctions critiques du back-end : couverture complète des branches importantes ;
- front-end : 70 % minimum ;
- seuils appliqués dans la CI.

La couverture ne remplace pas la qualité des assertions.

### 26.2 Unitaires

- schémas et règles des questions ;
- calcul des points et conversion du barème ;
- autorisation par propriétaire ;
- transformation IA ;
- détection des doublons ;
- nettoyage des fichiers ;
- exports ;
- rétention et suppression.

### 26.3 Intégration

- inscription, connexion, rotation et révocation ;
- mot de passe oublié ;
- isolation entre deux enseignants ;
- CRUD, corbeille et restauration ;
- lots IA valides, invalides, lents et annulés ;
- fournisseur Ollama simulé et OpenAI simulé ;
- validation et versions ;
- exports sujet et corrigé ;
- sauvegarde et restauration de PostgreSQL.

### 26.4 E2E Playwright

- inscription ;
- connexion ;
- création et autosauvegarde d’une leçon ;
- génération et reprise ;
- création ou modification manuelle d’une question ;
- validation ;
- téléchargement sujet et corrigé ;
- suppression de compte ;
- clavier et mobile.

### 26.5 Sécurité et accessibilité

- accès horizontal IDOR ;
- CSRF ;
- force brute et rate limiting ;
- injection CSV ;
- XSS dans le Markdown ;
- upload invalide ;
- secrets absents des bundles et journaux ;
- OWASP ZAP sur l’environnement de test ;
- axe-core et tests manuels RGAA.

### 26.6 Évaluation des modèles

Créer un corpus fictif couvrant plusieurs matières, niveaux, langues et longueurs. Comparer au minimum `eduquizai` 9B et `eduquizai-lite` 4B sur :

- fidélité au cours ;
- qualité des questions ;
- distracteurs ;
- exactitude des réponses ;
- respect des types et quantités ;
- validité du JSON ;
- absence de doublons ;
- temps ;
- mémoire ;
- avis humain.

Les modèles français spécialisés trouvés pendant la veille peuvent servir de références expérimentales, mais ils ne deviennent pas une dépendance du MVP sans évaluation, licence claire et validation.

## 27. Git, CI et dépendances

### 27.1 Branches

- `main` : version stable ;
- `dev` : prochaine version ;
- `feature/nom-fonctionnalite` : une fonctionnalité ;
- Pull Request de `feature/*` vers `dev` ;
- Pull Request de `dev` vers `main` pour une version ;
- protections sur `main` et `dev` ;
- fusion interdite si les contrôles échouent.

### 27.2 GitHub Actions

À chaque Pull Request :

1. installation reproductible avec `npm ci` ;
2. vérification du formatage ;
3. lint ;
4. TypeScript ;
5. tests unitaires et d’intégration ;
6. seuils de couverture ;
7. build du front-end et du back-end ;
8. E2E et accessibilité sur le pipeline approprié ;
9. `npm audit` ;
10. vérification de l’absence de secret.

Une vulnérabilité élevée ou critique affectant la production bloque la fusion. Dependabot propose des mises à jour hebdomadaires, toujours soumises aux tests.

La CI ne déploie rien sur Internet.

### 27.3 Livraison locale

Le volet CD du projet correspond à une livraison reproductible de la démonstration :

- construction des images du front-end et du back-end ;
- validation de `docker compose config` ;
- commande documentée `docker compose up --build` ;
- migrations et données fictives de démonstration ;
- contrôle de santé des services ;
- procédure d’arrêt et de restauration.

Le lancement reste volontaire et local. Il n’existe aucun déploiement automatique vers AWS ou un autre hébergeur.

### 27.4 Dépôt public

- licence MIT ;
- aucun PDF confidentiel ;
- aucun `.env` ;
- aucune clé ;
- aucune sauvegarde ;
- aucun journal ;
- aucune donnée réelle.

## 28. Documentation et livrables

`docs/` contient :

- architecture et décisions techniques ;
- diagrammes UML ;
- modèle de données ;
- maquettes et identité graphique ;
- sécurité ;
- RGPD ;
- accessibilité ;
- documentation utilisateur ;
- OpenAPI ;
- stratégie et fiches de tests ;
- résultats des tests ;
- journal de veille IA, RGPD et accessibilité ;
- comparaison des modèles IA ;
- préparation de la soutenance ;
- scénario de démonstration.

Le `README.md` permet à un évaluateur de :

- comprendre le projet ;
- installer les prérequis ;
- créer le `.env` ;
- lancer Docker ;
- appliquer les migrations ;
- charger les données fictives ;
- télécharger les modèles ;
- exécuter les tests ;
- ouvrir Swagger ;
- sauvegarder et restaurer PostgreSQL.

## 29. Plan de réalisation sur six semaines

Le planning reprend les durées indicatives du cahier des charges.

### Phase 0 - Analyse et conception, semaine 1

- dossier d’architecture et décisions ;
- diagrammes UML et modèle PostgreSQL ;
- maquettes et identité graphique ;
- règles de sécurité, RGPD et accessibilité ;
- dépôt, branches et protections ;
- structure `frontend`, `backend` et `docs`.

### Phase 1 - Développement UI et back-end, semaines 2 et 3

- projets Vite et Express séparés ;
- Docker Compose, PostgreSQL et Prisma ;
- inscription, connexion, sessions et mot de passe oublié ;
- API REST sécurisée ;
- CRUD, Markdown, import et historique des leçons ;
- modèle, éditeur, validation et versions des quiz ;
- exports et profil.

### Phase 2 - Intégration IA, semaine 4

- Ollama dans Docker ;
- Modelfile `eduquizai` et variante légère ;
- contrat `AIProvider` ;
- JSON Schema et Zod ;
- lots, progression, annulation et reprise ;
- évaluation Qwen 9B contre 4B ;
- fournisseur OpenAI facultatif.

### Phase 3 - Tests et sécurité, semaine 5

- tests unitaires, intégration et E2E ;
- OWASP ZAP ;
- audit RGAA ;
- vérifications RGPD ;
- performance ;
- sauvegarde et restauration ;
- correction des anomalies.

### Phase 4 - CI/CD et soutenance, semaine 6

- GitHub Actions ;
- livraison et démonstration locales avec Docker Compose ;
- documentation utilisateur ;
- fiche de test représentative ;
- journal de veille ;
- diaporama et scénario de démonstration ;
- répétition de la soutenance.

## 30. Definition of Ready

Une fonctionnalité est prête à commencer si :

- le besoin et le périmètre sont compris ;
- les critères d’acceptation sont testables ;
- les règles d’autorisation et de données sont identifiées ;
- les états d’interface sont définis ;
- les contrats API et données sont suffisamment clairs ;
- les dépendances sont disponibles ;
- aucun choix produit bloquant ne reste ouvert.

## 31. Definition of Done

Une fonctionnalité est terminée si :

- elle respecte ce document ;
- ses entrées, erreurs et cas limites sont gérés ;
- les autorisations sont vérifiées côté serveur ;
- elle est utilisable au clavier et sur mobile ;
- les tests pertinents sont ajoutés et réussissent ;
- formatage, lint, types et build réussissent ;
- la couverture ne régresse pas sous les seuils ;
- la documentation est à jour ;
- aucune clé ou donnée confidentielle n’est exposée ;
- le résultat a été réellement vérifié.

## 32. Registre consolidé des 96 décisions

1. Outil générique pour toutes matières et tous niveaux.
2. Pas de vérification d’e-mail obligatoire à l’inscription.
3. Resend pour les e-mails transactionnels, derrière une interface.
4. Accès 15 minutes et session persistante 30 jours.
5. Import par éditeur, copier-coller et `.txt` UTF-8 uniquement.
6. Rétention, corbeille, sauvegardes et journaux définis.
7. Développement local Docker ; AWS initialement envisagé.
8. Quotas et budgets définis pour OpenAI.
9. Versions créées lors des validations et restaurations.
10. Suppression de compte différée 30 jours et annulable.
11. Projet d’étude sans offre payante.
12. Pages légales de démonstration.
13. Cookies essentiels uniquement.
14. Contenu envoyé au fournisseur IA uniquement lors de « Générer ».
15. Éditeur Markdown avec prévisualisation.
16. Supprimer une leçon ne supprime pas ses quiz.
17. Autosauvegarde serveur après deux secondes.
18. Quiz de 1 à 100 questions.
19. QCM avec plusieurs bonnes réponses.
20. QCM de 2 à 6 propositions, bonnes et mauvaises.
21. Types autorisés et quantités exactes facultatives.
22. Difficulté libre.
23. Langue du cours par défaut, modifiable.
24. PDF, CSV et JSON dans le MVP.
25. Sujet et corrigé prévus.
26. Source insuffisante : moins de questions et avertissement.
27. Extrait source pour les questions générées.
28. Génération annulable.
29. Résultat partiel conservé.
30. Pas de bannière permanente « projet fictif ».
31. SchoolUp responsable fictif et domaine `.example`.
32. Données uniquement pour le service et la sécurité.
33. Quiz simple : 10 000 caractères et 10 questions.
34. Autres actions internes visées sous 500 ms au p95.
35. Recette RGAA 4.1.2 définie.
36. Stratégie Git `main`, `dev` et `feature/*`.
37. npm dans les deux projets.
38. Pas de dossier partagé initial.
39. AWS théorique uniquement ; démonstration locale.
40. CI de vérification et livraison locale Docker, sans déploiement public automatique.
41. Swagger/OpenAPI en développement.
42. Couverture back-end minimale de 80 %.
43. Deux dernières versions des navigateurs modernes.
44. Couverture front-end 70 % et E2E critiques.
45. Thème clair uniquement.
46. Un clic équivaut à une génération logique.
47. Deux reprises par lot et conservation du résultat.
48. Sauvegarde `pg_dump` et restauration testée.
49. Palette indigo, rose et porcelaine, style ludique.
50. Mascotte : petit hibou à l’écharpe.
51. Nom de la mascotte : Quizzy.
52. Comptes enseignants uniquement, conformément au PDF.
53. Champs nom, prénom, classe, date et note dans le sujet PDF.
54. Points par question, 1 par défaut.
55. Barème final libre, par exemple 20 ou 100.
56. Notation QCM tout ou rien ou points partiels.
57. Réponse des élèves hors application, correction par l’enseignant.
58. Corrigé avec les bonnes réponses ; explication uniquement pour vrai/faux conformément au PDF.
59. Sujet et corrigé téléchargés séparément.
60. Deux boutons distincts pour chaque format, sans ZIP.
61. Métadonnées du quiz validées.
62. Métadonnées de la leçon validées.
63. Recherche, filtres, tris et pagination des historiques.
64. Corbeille des quiz pendant 30 jours.
65. Inscription minimisée.
66. Mot de passe de 15 à 128 caractères.
67. Réinitialisation par lien unique de 30 minutes.
68. Défense contre les tentatives répétées.
69. Aucun espace administrateur.
70. Liste des pages du MVP validée.
71. Contenu du tableau de bord validé.
72. Règles de notifications et confirmations.
73. Délais, progression et annulation de génération.
74. Lots de 20 questions maximum.
75. Atteindre un quota externe ne bloque que l’IA.
76. Création et édition manuelles, sans duplication.
77. États brouillon et validé.
78. Export interdit avant validation.
79. Source facultative pour une question manuelle.
80. Export RGPD des données.
81. Changement d’e-mail sécurisé.
82. Changement de mot de passe sécurisé.
83. Liste fermée d’e-mails transactionnels.
84. Formats CSV et JSON stables et documentés.
85. Journaux minimisés pendant six mois.
86. Journaux locaux, aucun Sentry.
87. Secrets hors code et validation du `.env`.
88. `npm audit` et Dependabot.
89. Dépôt GitHub public.
90. Licence MIT.
91. Organisation des livrables dans `docs/`.
92. README complet pour les évaluateurs.
93. Architecture IA locale et interchangeable.
94. Modèle `eduquizai` basé sur Qwen 3.5 9B, variante 4B.
95. Aucun quota Ollama ; file d’attente et quotas OpenAI seulement.
96. Jeu d’évaluation comparatif obligatoire avant de figer le modèle.

## 33. Références

- Cahier des charges « EduQuizAI by SchoolUp », document confidentiel fourni séparément et interdit dans le dépôt public
- [OWASP - Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [OWASP - Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [OWASP - Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OWASP - CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
- [OWASP - File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
- [CNIL - Durées de conservation](https://www.cnil.fr/fr/les-durees-de-conservation-des-donnees)
- [CNIL - Droit à l’effacement](https://www.cnil.fr/fr/comprendre-mes-droits/le-droit-leffacement-supprimer-vos-donnees-en-ligne)
- [Référentiel général d’amélioration de l’accessibilité](https://accessibilite.numerique.gouv.fr/)
- [Google Fonts - Nunito Sans](https://fonts.google.com/specimen/Nunito%2BSans)
- [Lucide - intégration React](https://lucide.dev/guide/react/)
- [Ollama - Modelfile](https://docs.ollama.com/modelfile)
- [Ollama - Structured Outputs](https://docs.ollama.com/capabilities/structured-outputs)
- [Ollama - Qwen 3.5](https://ollama.com/library/qwen3.5)
- [Qwen 3.5 9B - fiche du modèle](https://huggingface.co/Qwen/Qwen3.5-9B)
- [OpenAI - Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [OpenAI - Contrôles des données](https://developers.openai.com/api/docs/guides/your-data)
- [OpenAI - Tarification](https://developers.openai.com/api/docs/pricing)
- [Resend - Express](https://resend.com/docs/send-with-express)

---

**Fin de la spécification.** Aucun choix fonctionnel bloquant ne reste ouvert avant la phase 0.
