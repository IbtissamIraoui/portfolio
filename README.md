# Portfolio - Ibtissam Iraoui 🚀

Portfolio personnel moderne et dynamique pour Ibtissam Iraoui, développeuse Full-Stack & Administratrice Réseau.

## À propos

Je suis **Ibtissam Iraoui**, une développeuse passionnée et étudiante en 2ème année du cycle d'ingénieur à l'ENSA El Jadida.

### Domaines d'expertise
- **Développement Web** : React, Vue.js, Tailwind CSS, Bootstrap, HTML/CSS
- **Backend** : Node.js, Laravel, Django, Spring Boot, PHP, Java EE
- **Systèmes & Réseaux** : Linux, Windows Server, TCP/IP, Firewall, VPN
- **Cloud & DevOps** : AWS, Azure, Docker, Git/GitHub
- **Bases de données** : MySQL, MongoDB, Oracle, Neo4j
- **IA & Data** : Machine Learning, Deep Learning, RAG, LLMs

## 🛠️ Technologies utilisées

### Frontend
- **React** avec TypeScript
- **Tailwind CSS** pour le styling
- **Framer Motion** pour les animations
- **Lucide React** pour les icônes

### Intégrations
- **API GitHub** pour les projets
- **Axios** pour les requêtes HTTP

### Déploiement
- **Netlify** (prêt pour le déploiement)

## 📋 Sections du Portfolio

1. **Hero Section** ✨ - Présentation principale avec CTA (CV, Projets, Contact)
2. **À Propos** 📝 - Profil, passions et compétences clés
3. **Compétences** 💻 - Technologies détaillées avec barres de niveau animées
4. **Projets** 🚀 - Intégration API GitHub avec filtrage par catégorie (Web, Backend, IA, Réseaux)
5. **Éducation** 🎓 - Timeline académique et certificats
6. **Contact** 💬 - Formulaire de contact et moyens de communication
7. **Footer** 👣 - Navigation, réseaux sociaux et copyright

## 🎨 Design

### Palette de couleurs
- **#FCF9EA** - Crème (fond principal)
- **#BADFDB** - Menthe (accent secondaire)
- **#FFA4A4** - Corail (accent principal)
- **#FFBDBD** - Corail clair (accent doux)

### Animations
- ✅ Animations au scroll
- ✅ Hover effects fluides
- ✅ Transitions de pages
- ✅ Animations 3D légères
- ✅ Indicateur de scroll fluide

## 📱 Responsive Design

Entièrement optimisé pour :
- 🖥️ Desktop (1920px+)
- 📱 Tablette (768px - 1920px)
- 📵 Mobile (320px - 768px)

## 🚀 Installation et démarrage

### Prérequis
- Node.js 16 ou supérieur
- npm ou yarn

### Installation

```bash
# Cloner/naviguer vers le projet
cd portfolio1

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Preview du build
npm run preview
```

Le portfolio sera accessible sur `http://localhost:5173`

## ✨ Fonctionnalités

- ✅ Animations fluides avec Framer Motion
- ✅ Intégration API GitHub automatique
- ✅ Filtrage des projets par catégorie
- ✅ Formulaire de contact fonctionnel
- ✅ Navigation sticky responsive
- ✅ Lazy loading des images
- ✅ SEO de base optimisé
- ✅ Accessibilité ARIA
- ✅ Scroll lisse et fluide
- ✅ Performance optimisée

## 📂 Structure du projet

```
portfolio1/
├── src/
│   ├── components/
│   │   └── Navbar.tsx              # Barre de navigation sticky
│   ├── sections/
│   │   ├── HeroSection.tsx         # Section d'accueil
│   │   ├── AboutSection.tsx        # À propos
│   │   ├── SkillsSection.tsx       # Compétences
│   │   ├── ProjectsSection.tsx     # Projets GitHub
│   │   ├── EducationSection.tsx    # Éducation & Certificats
│   │   ├── ContactSection.tsx      # Formulaire contact
│   │   └── Footer.tsx              # Pied de page
│   ├── data/
│   │   ├── skills.ts               # Données des compétences
│   │   ├── education.ts            # Données éducation
│   │   └── github.ts               # Hook API GitHub
│   ├── App.tsx                     # Composant principal
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Styles globaux
├── tailwind.config.js              # Configuration Tailwind
├── postcss.config.js               # Configuration PostCSS
├── vite.config.ts                  # Configuration Vite
└── package.json                    # Dépendances
```

## 🔄 Personnalisation

Pour adapter le portfolio à vos informations :

### 1. Contact & Réseaux
- Email : modifier dans `ContactSection.tsx` et `Footer.tsx`
- LinkedIn : mettre à jour les URLs
- GitHub : vérifier l'URL `IbtissamIraoui`

### 2. Compétences
- Éditer `src/data/skills.ts`
- Ajouter/modifier les catégories et niveaux

### 3. Éducation
- Modifier `src/data/education.ts`
- Ajouter écoles, diplômes et dates

### 4. Photo
- Remplacer le placeholder dans `HeroSection.tsx`
- Ajouter une photo professionnelle en format carré (300x300px minimum)

### 5. Projets GitHub
- L'API récupère automatiquement les repos publics
- Les topics et le langage catégorisent les projets

## 📈 Performance & SEO

- Lazy loading automatique
- Compression des assets avec Vite
- Code splitting optimisé
- Meta tags pour le SEO
- Optimisation des images
- Minification CSS/JS

## 🔐 Sécurité

- Validation des formulaires
- Sanitization des inputs
- Pas de données sensibles hardcodées
- HTTPS-ready pour déploiement

## 🌐 Déploiement sur Netlify

```bash
# 1. Build le projet
npm run build

# 2. Connecter à Netlify
# - Pousser sur GitHub
# - Connecter le repo à Netlify
# - Déploiement automatique à chaque push

# Ou deploy manuel :
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📧 Contact

- **Email** : ibtissam.iraoui@example.com
- **GitHub** : [@IbtissamIraoui](https://github.com/IbtissamIraoui)
- **LinkedIn** : [ibtissam-iraoui](https://linkedin.com/in/ibtissam-iraoui)

## 📄 Notes

- Remplacer tous les placeholders d'email/réseaux avec les vraies informations
- Ajouter une vraie photo de profil au lieu du placeholder
- Vérifier les links des certifications
- Tester sur mobile avant déploiement

## 📜 Licence

Portfolio personnel © 2024 Ibtissam Iraoui. Tous droits réservés.

---

Fait avec ❤️ par Ibtissam Iraoui | Développeuse Full-Stack & Administratrice Réseau
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
