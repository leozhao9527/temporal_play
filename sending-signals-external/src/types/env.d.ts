declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'test' | 'development' | 'production' | (string & {}); // (string & {}) defers to string but still allows literal types
    }
  }
}

export {};
