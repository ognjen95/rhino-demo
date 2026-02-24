/** @type {import('jest').Config} */
const config = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/packages', '<rootDir>/apps/template'],
  testMatch: ['**/__tests__/**/*.test.{ts,tsx}'],
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', {
      isolatedModules: true,
      tsconfig: {
        jsx: 'react-jsx',
        esModuleInterop: true,
        module: 'commonjs',
        moduleResolution: 'node',
        strict: false,
        skipLibCheck: true,
      },
    }],
  },
  moduleNameMapper: {
    '^@repo/ui/(.*)$': '<rootDir>/packages/ui/src/$1',
    '^@repo/types$': '<rootDir>/packages/types/src/index.ts',
    '^@repo/config$': '<rootDir>/packages/config/src/index.ts',
    '^@repo/constants$': '<rootDir>/packages/constants/src/index.ts',
    '^@repo/services/(.*)$': '<rootDir>/packages/services/src/$1',
    '^@repo/utils$': '<rootDir>/packages/utils/src/index.ts',
    '^@repo/hooks$': '<rootDir>/packages/hooks/src/index.ts',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  collectCoverageFrom: [
    'packages/*/src/**/*.{ts,tsx}',
    'apps/template/components/**/*.{ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
  ],
  transformIgnorePatterns: [
    '/node_modules/(?!(lucide-react|class-variance-authority|clsx|tailwind-merge)/)',
  ],
};

module.exports = config;
