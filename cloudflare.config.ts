import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  accountId: 'YOUR_CLOUDFLARE_ACCOUNT_ID',
  worker: {
    name: 'spraylabel',
    entrypoint: './src/worker.ts',
    compatibilityDate: '2026-11-30',
    domains: ['spraylabel.com', 'www.spraylabel.com'],
    assets: {
      runWorkerFirst: true,
      notFoundHandling: '404-page',
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: 'e8d55504-19e5-4c9e-92c7-99de4ef74acf',
        name: 'spraylabel-db',
      }),
      ADMIN_PASSWORD: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
      RESEND_API_KEY: bindings.secret(),
      // CREEM_WEBHOOK_SECRET: bindings.secret(), // Uncomment & bind real whsec_... in .env.secrets when Creem Live is enabled
    },
  },
});
