import { env } from "@projetlucie/lc-front-shared";

export type ProjectEnv = env.BaseEnv & {
  // Ajouter ici les variables d'environnement spécifiques au projet
  LC_PLATFORM_NAME: string;
  AWS_LUCIE_ENVIRONMENT: string;
  APP_DYNATRACE: string;
  APP_NAME: string;
  MUTUELLE_NAME: string;
  ESPACEADHERANT_APP_ENCRYPT_STORAGE: string;
  PLAYSTORE_URL: string;
  APPSTORE_URL: string;
  APP_MOBILE_LISTENER: string;
  APP_MOBILE_CUSTOM_SCHEME: string;
  GOOGLE_TAG_MANAGER_ID: string;
  LUCIE_THEME: string;
};

const projectEnv: ProjectEnv = {
  ...env.presets.dev.kmut,
  APP_CURRENT_DOMAIN: "front-CXS",
  LC_PLATFORM_NAME: "lucie",
  AWS_LUCIE_ENVIRONMENT: "dev",
  DOMAINE: "dev.jajiconseil.fr",
  APP_DYNATRACE: "",
  APP_NAME: "KLESIA Mut'",
  MUTUELLE_NAME: "KLESIA Mut'",
  ESPACEADHERANT_APP_ENCRYPT_STORAGE: "false",
  PLAYSTORE_URL: "",
  APPSTORE_URL: "",
  APP_MOBILE_LISTENER: "",
  APP_MOBILE_CUSTOM_SCHEME: "",
  GOOGLE_TAG_MANAGER_ID: "",
  LUCIE_THEME: "kmut",
};

env.createLocalEnvFile(projectEnv);
