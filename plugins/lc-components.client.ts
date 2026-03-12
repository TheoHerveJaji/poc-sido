/**
 * Plugin Nuxt pour enregistrer les composants @projetlucie/lc-front-components
 * Le suffixe .client.ts indique que ce plugin ne s'exécute que côté client
 */

import "reflect-metadata";

// Import des styles des composants Lucie
import "@projetlucie/lc-front-components/style.css";

import { components } from "@projetlucie/lc-front-components";

export default defineNuxtPlugin((nuxtApp) => {
  // Enregistrer tous les composants Lucie globalement
  for (const [name, component] of Object.entries(components)) {
    nuxtApp.vueApp.component(name, component as any);
  }
});
