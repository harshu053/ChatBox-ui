/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'chat-bg': '#212121',
        'sidebar-bg': '#171717',
        'message-bg': '#2f2f2f',
        'input-bg': '#40414f',
        'text-primary': '#ececf1',
        'text-secondary': '#8e8ea0',
        'border-color': '#4d4d4f',
        'hover-bg': '#2a2b32',
      },
    },
  },
  plugins: [],
}