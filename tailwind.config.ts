import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0A0D14',
        panel: '#121828',
        accent: '#7C3AED'
      }
    }
  },
  plugins: []
};

export default config;
