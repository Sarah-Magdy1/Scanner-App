/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#C41E3A',
          'red-light': '#FEE2E2',
          'red-bg': '#fef2f3',
        },
        status: {
          'active-text': '#15803d',
          'active-bg': '#f0fdf4',
          'active-icon': '#16a34a',
          'inactive-text': '#dc2626',
          'inactive-bg': '#fef2f2',
          'inactive-icon': '#DC2626',
        },
        qr: {
          'owner-text': '#7C3AED',
          'tenant-text': '#D97706',
          'guest-text': '#2563EB',
          'guest-bg': '#eff6ff',
        },
        card: {
          bg: '#f9f9f9',
          border: '#E5E7EB',
        },
        chip: {
          bg: '#fef2f3',
          color: '#EF4444',
        },
      },
    },
  },
  plugins: [],
};
