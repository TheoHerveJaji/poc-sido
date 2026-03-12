import { env } from "@projetlucie/lc-front-shared";
const projectEnv = {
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
