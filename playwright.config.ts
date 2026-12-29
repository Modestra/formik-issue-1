import { defineConfig } from '@playwright/test';

const baseURL = 'http://172.19.0.1:6173';

export default defineConfig({
    testDir: './tests',
    use: { baseURL },
    webServer: {
        command: 'npm start -- --host 172.19.0.1 --port 6173 --strictPort',
        reuseExistingServer: !process.env.CI,
        url: baseURL,
    },
});
