// Mock Firebase configuration for local development
// This allows the app to run without Firebase dependencies

interface MockUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface MockAuth {
  currentUser: MockUser | null;
  onAuthStateChanged: (callback: (user: MockUser | null) => void) => () => void;
  signInWithPopup: (provider: any) => Promise<{ user: MockUser }>;
  signOut: () => Promise<void>;
}

// Mock user for development
const mockUser: MockUser = {
  uid: 'mock-user-id',
  email: 'dev@example.com',
  displayName: 'Developer User',
  photoURL: null,
};

// Mock auth implementation
const mockAuth: MockAuth = {
  currentUser: null,
  onAuthStateChanged: (callback) => {
    // Simulate auth state change
    setTimeout(() => callback(null), 100);
    return () => {}; // unsubscribe function
  },
  signInWithPopup: async () => {
    // Simulate successful login
    mockAuth.currentUser = mockUser;
    return { user: mockUser };
  },
  signOut: async () => {
    // Simulate logout
    mockAuth.currentUser = null;
  },
};

// Mock app
const app = {};

// Export mock implementations
export { app, mockAuth as auth };
