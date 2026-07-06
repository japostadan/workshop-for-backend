import { createApp } from "./server.js";
import { createStoreFromEnv } from "./db/quote-store-factory.js";

export async function createConfiguredApp(seedQuotes = []) {
  const store = createStoreFromEnv(seedQuotes);
  await store.initialize();
  return createApp(store, process.env.CORS_ORIGIN);
}
