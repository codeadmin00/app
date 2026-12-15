import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dpboss.net',
  appName: 'DP Boss',
  webDir: 'www',
  server: {
    // Points the app at your local Next.js dev server so the WebView
    // gets the exact same server-rendered UI/functionality as the browser.
    // Swap this to your production URL before shipping.
    url: 'http://192.168.29.81:3000',
    cleartext: true,
  },
};

export default config;
