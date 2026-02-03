/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}, // <--- AQUI ESTÁ A MÁGICA (mudou de 'tailwindcss' para isso)
    autoprefixer: {},
  },
};

export default config;