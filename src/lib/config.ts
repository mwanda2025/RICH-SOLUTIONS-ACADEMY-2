// Local development configuration
// This replaces Firebase environment variables for local development

export const config = {
  // Mock Firebase configuration
  firebase: {
    apiKey: 'mock-api-key',
    authDomain: 'localhost:3000',
    projectId: 'local-dev',
    storageBucket: 'local-dev.appspot.com',
    messagingSenderId: '123456789',
    appId: 'mock-app-id',
  },
  
  // App configuration
  app: {
    name: 'Rich Solutions Academy',
    environment: 'local',
    version: '1.0.0',
  },
  
  // Development settings
  dev: {
    mockAuth: true,
    mockData: true,
  }
};

export default config;
