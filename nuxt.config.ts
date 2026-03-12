// Configuration Nuxt 3 pour le POC Contentieux SIDO – CXS
// Utilise le design system Lucie avec le thème jaji-preview

import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineNuxtConfig({
  // Désactiver le SSR pour éviter les erreurs avec vue-pdf-embed
  // (vue-pdf-embed utilise 'self' qui n'existe pas côté serveur)
  ssr: false,

  // Activer les devtools pour le développement
  devtools: { enabled: true },

  // Configuration TypeScript stricte
  typescript: {
    strict: true,
  },

  // Modules Nuxt
  modules: [],

  // Fichiers CSS globaux - Thème Lucie (kmut) + Composants
  css: [
    // Styles personnalisés du projet (les CSS Lucie sont importés via alias dans le plugin)
    "~/assets/css/theme.css",
    "~/assets/css/main.css",
  ],

  // Configuration Vite pour résoudre les imports du thème
  vite: {
    css: {
      preprocessorOptions: {
        // Add your preprocessor options here, e.g. scss, sass, less, etc.
        // Example for SCSS:
        // scss: {
        //   additionalData: `@import "${resolve(__dirname, "node_modules/@projetlucie/lc-front-theme/dist/kmut/styles/_base.scss")}";`,
        // },
      },
    },
    resolve: {
      alias: {
        "@lc-theme": resolve(
          __dirname,
          "node_modules/@projetlucie/lc-front-theme/dist/kmut/styles",
        ),
        // Remplacer vue-pdf-embed par un stub vide (non utilisé dans ce POC)
        "vue-pdf-embed": resolve(__dirname, "stubs/vue-pdf-embed.js"),
      },
    },
    // Optimisation pour éviter les erreurs avec vue-pdf-embed
    optimizeDeps: {
      exclude: ["vue-pdf-embed"],
    },
  },

  // Exclure vue-pdf-embed du SSR (utilise des API navigateur)
  build: {
    transpile: ["vue-pdf-embed"],
  },

  // Configuration runtime pour les variables d'environnement
  runtimeConfig: {
    // Variables serveur uniquement (non exposées au client)
    dbHost: process.env.DB_HOST || "SLRE7BDD160",
    dbPort: process.env.DB_PORT || "3306",
    dbUser: process.env.DB_USER || "CXSRE701",
    dbPassword: process.env.DB_PASSWORD || "",
    dbName: process.env.DB_NAME || "CXSRE701",

    // Variables publiques (exposées au client)
    public: {
      appName: "Contentieux SIDO – CXS",
      appVersion: "1.0.0",
    },
  },

  // Configuration de l'application
  app: {
    head: {
      title: "Contentieux SIDO – CXS",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content: "Application de consultation des dossiers contentieux SIDO",
        },
      ],
    },
  },

  // Configuration Vue - les composants Lucie sont maintenant en PascalCase (LcComponent)
  // donc la configuration isCustomElement n'est plus nécessaire

  compatibilityDate: "2025-02-06",
});
