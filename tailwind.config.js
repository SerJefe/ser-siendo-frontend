/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./**/*.{html,js,ts,tsx,jsx}'],
  theme: {
    extend: {
      colors: {
        serSiendo: {
          50:  '#f0f9ff',
          100: '#e0f2fe',
          500: '#3A86FF',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#003f5c',
          900: '#0A2240',
          accent: '#ffd60a',
        },
        serJefe: {
          bg:   '#1B3A5C',
          mid:  '#234668',
          gold: '#D4B86A',
          ink:  '#0E2238',
        },
        condugas: {
          navy:   '#1E3A8A',
          orange: '#F5A623',
          gold:   '#F5C518',
          ink:    '#0E2238',
        },
        alletagia: {
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        state: {
          supervivencia: '#ef4444',
          control:       '#3b82f6',
          desarrollo:    '#22c55e',
          arquitectura:  '#a855f7',
        },
        op: {
          bg:   '#07090d',
          bg2:  '#0c1017',
          bg3:  '#111827',
          text: '#e2e8f0',
          cyan: '#06b6d4',
        },
      },
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Crimson Text"', 'serif'],
        op:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:  ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        'xl':  '16px',
        '2xl': '24px',
      },
      boxShadow: {
        card:    '0 4px 12px rgba(0,0,0,0.06)',
        lift:    '0 20px 40px rgba(0,0,0,0.10)',
        premium: '0 25px 50px rgba(0,0,0,0.15)',
      },
      backgroundImage: {
        'grad-hero': 'linear-gradient(135deg, #003f5c 0%, #3A86FF 50%, #58a4ff 100%)',
        'grad-sj':   'linear-gradient(135deg, #1B3A5C 0%, #234668 100%)',
      },
    },
  },
  plugins: [],
};
