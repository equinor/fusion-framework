import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './playwright',
  outputDir: './playwright/.results',
  // Specs share one mock-server process; overrides and resets use `?scope=session` so workers stay isolated.
  fullyParallel: true,
  // Leaves room for slow app startup plus the analytics batch wait on CI runners.
  timeout: 45_000,
  // Browser assertions run against production-built files rather than Vite's development graph.
  expect: { timeout: 15_000 },
  webServer: [
    {
      command:
        'ffc mock-server ./mocks --host 127.0.0.1 --port 4010 --analytics-seed mocks/analytics.seed.jsonl',
      url: 'http://127.0.0.1:4010/@fusion-mock/discovery',
      // A reused local server keeps the env it was started with; start it with the opt-out too.
      reuseExistingServer: !process.env.CI,
      // CLI telemetry is on by default and leaves localhost; hermetic mock runs opt out explicitly.
      env: { FUSION_CLI_TELEMETRY_OPTOUT: '1' },
    },
    {
      // Bind both servers and their clients to one address family on Windows.
      command:
        'ffc app build && ffc app serve --host 127.0.0.1 --port 3000 --mock http://127.0.0.1:4010',
      // Probe the bootstrap module without depending on the SPA HTML Accept header.
      url: 'http://127.0.0.1:3000/@fusion-spa-bootstrap.js',
      timeout: 120_000,
      reuseExistingServer: !process.env.CI,
      env: { FUSION_CLI_TELEMETRY_OPTOUT: '1' },
    },
  ],
  use: {
    baseURL: 'http://127.0.0.1:3000',
    // Fails every non-loopback request (such as the EDS font CDN) so the run stays on localhost.
    proxy: { server: 'http://127.0.0.1:1', bypass: '127.0.0.1,localhost,*.localhost' },
  },
});
