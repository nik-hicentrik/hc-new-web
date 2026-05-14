/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      /* --------------------------------------------------------
         BRAND COLORS
         Use as: bg-hi-navy, text-hi-blue, border-hi-violet etc.
      -------------------------------------------------------- */
      colors: {
        hi: {
          navy:    '#07091A',
          'navy-light': '#0D1030',
          blue:    '#2563EB',
          'blue-light': '#3B82F6',
          'blue-glow': '#60A5FA',
          violet:  '#7C3AED',
          'violet-light': '#8B5CF6',
          cyan:    '#06B6D4',
          'cyan-light': '#67E8F9',
          white:   '#F0F4FF',
          'white-dim': 'rgba(240, 244, 255, 0.6)',
        },
      },

      /* --------------------------------------------------------
         FONT FAMILIES — pair a geometric sans with monospace
      -------------------------------------------------------- */
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        mono:  ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },

      /* --------------------------------------------------------
         CUSTOM ANIMATIONS
         All reference keyframes defined in keyframes.css.
         These expose Tailwind utility classes like:
           animate-float, animate-glow-pulse, animate-fade-up
      -------------------------------------------------------- */
      animation: {
        'float':              'float 8s ease-in-out infinite',
        'float-slow':         'float-slow 10s ease-in-out infinite',
        'float-fast':         'float-fast 5s ease-in-out infinite',
        'glow-pulse':         'glow-pulse 2.5s ease-out infinite',
        'glow-pulse-slow':    'glow-pulse 3.5s ease-out infinite',
        'particle-drift':     'particle-drift 20s linear infinite',
        'gradient-shift':     'gradient-shift 12s ease-in-out infinite alternate',
        'gradient-breathe':   'gradient-breathe 10s ease-in-out infinite',
        'fade-up':            'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-up-hero':       'fade-up-hero 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-left':          'fade-left 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-right':         'fade-right 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'btn-pulse-glow':     'btn-pulse-glow 2.5s ease-in-out infinite',
        'btn-shimmer':        'btn-shimmer 3s ease-in-out infinite',
        'char-reveal':        'char-reveal 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'glitch-primary':     'glitch-primary 4s steps(1) infinite',
        'glitch-secondary':   'glitch-secondary 4s steps(1) infinite',
        'scan-line':          'scan-line 4s linear infinite',
        'breathe':            'breathe 4s ease-in-out infinite',
        'orb-shift':          'orb-color-shift 15s ease-in-out infinite',
        'border-spin':        'border-glow-rotate 3s linear infinite',
        'ripple':             'ripple-expand 0.6s ease-out forwards',
        'count-up':           'count-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'card-enter':         'card-enter 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'cursor-blink':       'cursor-blink 0.8s step-end infinite',
        'emoji-rise':         'emoji-cosmic-rise 4s ease-out forwards',
        'cursor-spark':       'cursor-spark 0.6s ease-out forwards',
        'progress-fill':      'progress-fill 0.1s linear',
      },

      keyframes: {
        /* Duplicate minimal keyframes here so Tailwind JIT includes them.
           Full definitions live in keyframes.css for maintainability. */
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-18px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-24px)' },
        },
        'float-fast': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        'glow-pulse': {
          '0%':   { transform: 'scale(1)',   opacity: '0.8' },
          '60%':  { transform: 'scale(1.6)', opacity: '0.2' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'card-enter': {
          '0%':   { opacity: '0', transform: 'translateY(32px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'btn-pulse-glow': {
          '0%':   { boxShadow: '0 0 0 0 rgba(37,99,235,0.7), 0 0 0 0 rgba(124,58,237,0.4)' },
          '50%':  { boxShadow: '0 0 0 12px rgba(37,99,235,0), 0 0 0 24px rgba(124,58,237,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(37,99,235,0), 0 0 0 0 rgba(124,58,237,0)' },
        },
        'cursor-blink': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        'breathe': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%':      { transform: 'scale(1.04)' },
        },
        'ripple-expand': {
          '0%':   { transform: 'translate(-50%, -50%) scale(0)', opacity: '0.6' },
          '100%': { transform: 'translate(-50%, -50%) scale(4)', opacity: '0' },
        },
        'gradient-breathe': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%':      { opacity: '0.65', transform: 'scale(1.15)' },
        },
      },

      /* --------------------------------------------------------
         TRANSITION TIMING — easing library
      -------------------------------------------------------- */
      transitionTimingFunction: {
        'bounce-out':   'cubic-bezier(0.22, 1, 0.36, 1)',
        'spring':       'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth-decel': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },

      /* --------------------------------------------------------
         CUSTOM BOX-SHADOWS — neon glow system
      -------------------------------------------------------- */
      boxShadow: {
        'glow-blue':       '0 0 20px rgba(37,99,235,0.35), 0 0 50px rgba(37,99,235,0.15), 0 8px 30px rgba(0,0,0,0.5)',
        'glow-violet':     '0 0 20px rgba(124,58,237,0.35), 0 0 50px rgba(124,58,237,0.15), 0 8px 30px rgba(0,0,0,0.5)',
        'glow-cyan':       '0 0 15px rgba(6,182,212,0.4), 0 0 35px rgba(6,182,212,0.2), 0 4px 20px rgba(0,0,0,0.4)',
        'glow-brand':      '0 0 20px rgba(37,99,235,0.3), 0 0 50px rgba(124,58,237,0.2), 0 0 80px rgba(37,99,235,0.1), 0 8px 30px rgba(0,0,0,0.5)',
        'card-default':    '0 2px 8px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)',
        'btn-hover':       '0 0 20px rgba(37,99,235,0.5), 0 0 40px rgba(124,58,237,0.3), 0 8px 24px rgba(0,0,0,0.4)',
        'inner-glow':      'inset 0 0 20px rgba(37,99,235,0.1)',
      },

      /* --------------------------------------------------------
         CUSTOM BACKGROUND GRADIENTS
      -------------------------------------------------------- */
      backgroundImage: {
        'hero-bg':        'radial-gradient(ellipse 80% 50% at 20% 30%, rgba(37,99,235,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 70%, rgba(124,58,237,0.1) 0%, transparent 60%)',
        'brand-gradient': 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
        'brand-gradient-alt': 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 50%, #06B6D4 100%)',
        'text-gradient':  'linear-gradient(135deg, #60A5FA 0%, #A78BFA 50%, #67E8F9 100%)',
        'glass-border':   'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 100%)',
        'conic-border':   'conic-gradient(from 180deg at 50% 50%, rgba(37,99,235,0) 0deg, rgba(37,99,235,0.7) 90deg, rgba(124,58,237,0.7) 180deg, rgba(6,182,212,0.5) 270deg, rgba(37,99,235,0) 360deg)',
      },

      /* --------------------------------------------------------
         BACKDROP BLUR EXTENSIONS
      -------------------------------------------------------- */
      backdropBlur: {
        xs:  '2px',
        '4xl': '64px',
      },

      /* --------------------------------------------------------
         BORDER RADIUS EXTENSIONS
      -------------------------------------------------------- */
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },

      /* --------------------------------------------------------
         SPACING EXTENSIONS — for precise layout control
      -------------------------------------------------------- */
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '72': '18rem',
        '84': '21rem',
        '96': '24rem',
        '128': '32rem',
      },
    },
  },

  plugins: [
    /* --------------------------------------------------------
       PLUGIN: Glass morphism utility
       Adds: .glass, .glass-sm, .glass-lg
    -------------------------------------------------------- */
    function({ addUtilities, addComponents, theme }) {
      addUtilities({
        '.glass': {
          background: 'rgba(255, 255, 255, 0.04)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        },
        '.glass-navy': {
          background: 'rgba(7, 9, 26, 0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(37, 99, 235, 0.12)',
        },
        '.glass-blue': {
          background: 'rgba(37, 99, 235, 0.08)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(37, 99, 235, 0.2)',
        },
        '.text-glow-blue': {
          textShadow: '0 0 7px rgba(37,99,235,0.9), 0 0 14px rgba(37,99,235,0.7), 0 0 30px rgba(37,99,235,0.5)',
        },
        '.text-glow-violet': {
          textShadow: '0 0 7px rgba(124,58,237,0.9), 0 0 14px rgba(124,58,237,0.7), 0 0 30px rgba(124,58,237,0.5)',
        },
        '.text-glow-cyan': {
          textShadow: '0 0 5px rgba(6,182,212,1), 0 0 12px rgba(6,182,212,0.8), 0 0 28px rgba(6,182,212,0.5)',
        },
        '.text-gradient': {
          background: 'linear-gradient(135deg, #60A5FA 0%, #A78BFA 50%, #67E8F9 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        },
        '.no-scrollbar::-webkit-scrollbar': {
          display: 'none',
        },
        '.no-scrollbar': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
        },
        '.perspective': {
          perspective: '1000px',
        },
        '.preserve-3d': {
          transformStyle: 'preserve-3d',
        },
        '.backface-hidden': {
          backfaceVisibility: 'hidden',
        },
        '.gpu': {
          transform: 'translateZ(0)',
          willChange: 'transform',
        },
      });

      addComponents({
        /* Reusable button component */
        '.btn-hi-primary': {
          position: 'relative',
          overflow: 'hidden',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '9999px',
          padding: '14px 36px',
          color: '#F0F4FF',
          fontWeight: '600',
          letterSpacing: '0.02em',
          cursor: 'pointer',
          transition: 'all 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
          animation: 'btn-pulse-glow 2.5s ease-in-out infinite',
          '&:hover': {
            transform: 'translateY(-2px) scale(1.03)',
            filter: 'brightness(1.15)',
            boxShadow: '0 0 20px rgba(37,99,235,0.5), 0 0 40px rgba(124,58,237,0.3), 0 8px 24px rgba(0,0,0,0.4)',
            animation: 'none',
          },
        },

        /* Reusable card component */
        '.card-hi': {
          position: 'relative',
          borderRadius: '16px',
          background: 'rgba(7, 9, 26, 0.7)',
          border: '1px solid rgba(37, 99, 235, 0.15)',
          padding: '32px',
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.35s ease',
          '&:hover': {
            transform: 'translateY(-6px) scale(1.02)',
            boxShadow: '0 0 20px rgba(37,99,235,0.35), 0 0 50px rgba(37,99,235,0.15), 0 8px 30px rgba(0,0,0,0.5)',
          },
        },
      });
    },
  ],
};
