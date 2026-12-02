import nextJest from 'next/jest.js';

const configure = nextJest({ dir: './' });
export default configure({ testEnvironment: 'jsdom', testMatch: ['<rootDir>/unit/**/*.test.jsx'] });
