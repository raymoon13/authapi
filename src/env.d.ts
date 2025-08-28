declare namespace NodeJS {
  interface ProcessEnv {
    CLIENT_ID: string;
    REDIRECT_URI: string;
    CLIENT_SECRET: string;
    DOMAIN_NAME: string;
    // Add other env vars as needed
  }
}