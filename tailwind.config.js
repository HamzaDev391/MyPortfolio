export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#FAFAFA',
        surface: '#FFFFFF',
        surface2: '#F5F5F5',
        text: '#111827',
        textSecondary: '#6B7280',
        border: '#E5E7EB',
        primary: '#2563EB',
        secondary: '#06B6D4',
        success: '#22C55E',
        warning: '#F59E0B',
        error: '#EF4444',
        darkBackground: '#0B0F19',
        darkSurface: '#111827',
        darkSurface2: '#1F2937',
        darkText: '#F9FAFB',
        darkTextSecondary: '#9CA3AF',
        darkBorder: '#374151',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(17, 24, 39, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
      },
    },
  },
  plugins: [],
}
