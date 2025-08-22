// theme.config.ts - Unified Theme Configuration
export const theme = {
  colors: {
    // Primary brand colors - Cyan/Blue gradient theme
    primary: {
      50: '#ecfeff',
      100: '#cffafe', 
      200: '#a5f3fc',
      300: '#67e8f9',
      400: '#22d3ee', // Main cyan
      500: '#06b6d4',
      600: '#0891b2',
      700: '#0e7490',
      800: '#155e75',
      900: '#164e63',
    },
    
    // Secondary colors - Purple accents
    secondary: {
      50: '#faf5ff',
      100: '#f3e8ff',
      200: '#e9d5ff',
      300: '#d8b4fe',
      400: '#c084fc',
      500: '#a855f7', // Main purple
      600: '#9333ea',
      700: '#7c3aed',
      800: '#6b21a8',
      900: '#581c87',
    },
    
    // Neutral colors - Dark theme base
    neutral: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a', // Main dark background
    },
    
    // Accent colors
    accent: {
      blue: '#3b82f6',
      green: '#10b981',
      yellow: '#f59e0b',
      red: '#ef4444',
      orange: '#f97316',
    },
    
    // Semantic colors
    success: '#10b981',
    warning: '#f59e0b', 
    error: '#ef4444',
    info: '#3b82f6',
  },
  
  gradients: {
    primary: 'from-cyan-400 via-blue-500 to-purple-600',
    secondary: 'from-purple-400 via-pink-500 to-red-500',
    dark: 'from-gray-900 via-black to-gray-900',
    light: 'from-white via-cyan-50 to-blue-50',
    text: 'from-white via-cyan-200 to-cyan-400',
    button: 'from-cyan-400 via-blue-500 to-purple-600',
  },
  
  shadows: {
    glow: {
      cyan: '0px 0px 30px rgba(34, 211, 238, 0.5)',
      purple: '0px 0px 30px rgba(168, 85, 247, 0.5)',
      blue: '0px 0px 30px rgba(59, 130, 246, 0.5)',
    },
    card: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    elevated: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  },
  
  animations: {
    particle: {
      color: '#00ffff',
      quantity: 100,
      size: 0.5,
      staticity: 30,
    },
    transitions: {
      fast: '150ms ease-in-out',
      normal: '300ms ease-in-out', 
      slow: '500ms ease-in-out',
    },
  },
  
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
    },
  },
  
  components: {
    button: {
      primary: {
        bg: 'bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600',
        hover: 'hover:shadow-[0px_0px_30px_rgba(34,211,238,0.5)]',
        text: 'text-white',
        border: 'border-transparent',
      },
      secondary: {
        bg: 'bg-gradient-to-r from-gray-700 via-gray-800 to-black',
        hover: 'hover:shadow-[0px_0px_20px_rgba(107,114,128,0.5)]',
        text: 'text-white',
        border: 'border-gray-600',
      },
      outline: {
        bg: 'bg-transparent',
        hover: 'hover:bg-cyan-500/10',
        text: 'text-cyan-400 hover:text-cyan-300',
        border: 'border-cyan-500/30',
      },
    },
    
    card: {
      dark: {
        bg: 'bg-gray-900/70',
        border: 'border-cyan-500/20',
        backdrop: 'backdrop-blur-xl',
        shadow: 'shadow-2xl shadow-cyan-500/10',
      },
      light: {
        bg: 'bg-white/50',
        border: 'border-slate-200',
        backdrop: 'backdrop-blur-sm',
        shadow: 'shadow-lg',
      },
    },
    
    input: {
      dark: {
        bg: 'bg-slate-900',
        text: 'text-slate-100',
        border: 'border-slate-700',
        focus: 'focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500',
      },
      light: {
        bg: 'bg-white',
        text: 'text-slate-900',
        border: 'border-slate-300',
        focus: 'focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500',
      },
    },
  },
} as const;

export type Theme = typeof theme;
export default theme;

