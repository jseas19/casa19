import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.casa19.paseos',
  appName: 'Casa19',
  webDir: 'dist/casa19-frontend/browser',
  server: {
    androidScheme: 'https'
  }
};

export default config;
