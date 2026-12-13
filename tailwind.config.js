/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'sage': '#A5AB94',
        'sage-light': '#C3C9B3',
        'linen': '#F1E3D3',
        'peach': '#F1CEB8',
        'coral': '#EE9E87',
        'cream': '#FBF7F0',
        'surface': '#FFFDF9',
        'sage-wash': '#E8EBE1',
        'peach-wash': '#F8E7DC',
        'ink': '#303B30',
        'muted': '#465144',
        'forest': '#425340',
        'forest-hover': '#3C503B',
        'border': '#D3D5C7',
        'field-border': '#818B78',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        script: ['Allura', 'cursive'],
      },
    },
  },
  plugins: [],
}
