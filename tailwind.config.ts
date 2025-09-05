/** @format */

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./designSystem/**/*.{js,ts,jsx,tsx,mdx}",
    "./.HModule/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		screens: {
  			'2xs': '320px',
  			xs: '480px',
  			'2xl': '1920px',
  			'3xl': '2200px',
  			'4xl': '3640px'
  		},
  		colors: {
  			white: '#f8f8fa',
  			layer1: '#000',
  			layer2: '#f5f5f5',
  			layer3: '#0f0f0f14',
  			blayer1: '#0f0f0f',
  			blayer2: '#1a1a1a',
  			blayer3: '#242527',
  			blayer4: '#38383c',
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			accent2: '#ff0000',
  			navlayer1: '#1a1a1a',
  			navlayer2: 'hsl(0 0% 24% / 1)',
  			textwhite1: '#111111',
  			textwhite2: '#adb3b8',
  			textblack1: '#fafafa',
  			textblack2: '#bfbfbf',
  			textblack3: '#808080',
  			hwhitebg: '#d4d4d4',
  			hgray: '#8E8E93',
  			hblack: '#212121',
  			hgray2: 'rgb(230, 230, 230)',
  			hwhite: '#eaeaea',
  			hred: '#e10023',
  			hblue: '#2971FF',
  			horange: '#b64400',
  			horange2: '#ff6436',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			blueTech: '#2961F6',
  			utiwhite: '#dbdbdb',
  			black: '#000000',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		transitionTimingFunction: {
  			'in-expo': 'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
  			'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
  			'in-out-expo': 'cubic-bezier(0.87, 0, 0.13, 1)',
  			soft: 'cubic-bezier(0.4, 0, 0.2, 1)',
  			bounce: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  			snappy: 'cubic-bezier(0.6, -0.28, 0.735, 0.045)'
  		},
  		fontSize: {
  			'3xs': '0.58rem',
  			'2xs': '0.75rem',
  			xs: '0.8125rem',
  			sm: '0.9375rem',
  			base: '1.0625rem',
  			lg: '1.1875rem',
  			xl: '1.375rem',
  			'2xl': '1.5rem',
  			'3xl': '1.8125rem',
  			'4xl': '2.375rem',
  			'5xl': '3rem',
  			xxs: '0.625rem'
  		},
  		fontFamily: {
  			mono: [
  				'IBM Plex Mono',
  				'monospace'
  			],
  			redaction: [
  				'Redaction',
  				'sans-serif'
  			],
  			'redaction-10': [
  				'Redaction-10',
  				'sans-serif'
  			],
  			'redaction-20': [
  				'Redaction-20',
  				'sans-serif'
  			],
  			'redaction-35': [
  				'Redaction-35',
  				'sans-serif'
  			],
  			'redaction-50': [
  				'Redaction-50',
  				'sans-serif'
  			],
  			'redaction-70': [
  				'Redaction-70',
  				'sans-serif'
  			],
  			'redaction-100': [
  				'Redaction-100',
  				'sans-serif'
  			],
  			primary: [
  				'HelveticaNeue',
  				'Helvetica',
  				'Arial',
  				'sans-serif'
  			],
  			'martian-mono': [
  				'Martian Mono',
  				'serif'
  			],
  			'jersey-25': [
  				'Jersey 25',
  				'sans-serif'
  			],
  			is: [
  				'Instrument Serif',
  				'serif'
  			],
  			ps: [
  				'Public Sans',
  				'sans-serif'
  			]
  		},
  		borderBlack: {
  			DEFAULT: '#000000',
  			full: '0.125rem solid #000000'
  		},
  		backgroundImage: {
  			'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
  			'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
  		},
  		boxShadow: {
  			blur: '0px 40px 80px 0px rgba(0,0,0,0.3), 0px 7px 10px 0px rgba(0,0,0,0.09)',
  			'blur-shadow-big': '0px 40px 80px 0px rgba(0,0,0,0.3), 0px 7px 10px 0px rgba(0,0,0,0.09)',
  			'blur-shadow-small': '0px 2px 4px 0px rgba(0,0,0,0.1)',
  			recessed: 'inset 0px 1.5px 4px 0px rgba(0,0,0,0.1), inset 0px 1.5px 4px 0px rgba(0,0,0,0.08), inset 0px -0.5px 1px 0px rgba(255,255,255,0.25), inset 0px -0.5px 1px 0px rgba(255,255,255,0.3)',
  			'recessed-highlights': 'inset 0px -0.5px 1px 0px rgba(255,255,255,0.2), inset 0px -0.5px 1px 0px rgba(94,94,94,0.3)'
  		},
  		borderRadius: {
  			'rounded-0': '0rem',
  			'rounded-1': '0.0625rem',
  			'rounded-2': '0.125rem',
  			'rounded-3': '0.1875rem',
  			'rounded-4': '0.25rem',
  			'rounded-5': '0.3125rem',
  			'rounded-6': '0.375rem',
  			'rounded-7': '0.4375rem',
  			'rounded-8': '0.5rem',
  			'rounded-9': '0.5625rem',
  			'rounded-10': '0.625rem',
  			'rounded-11': '0.6875rem',
  			'rounded-12': '0.75rem',
  			'rounded-13': '0.8125rem',
  			'rounded-14': '0.875rem',
  			'rounded-15': '0.9375rem',
  			'rounded-16': '1rem',
  			'rounded-17': '1.0625rem',
  			'rounded-18': '1.125rem',
  			'rounded-19': '1.1875rem',
  			'rounded-20': '1.25rem',
  			'rounded-21': '1.3125rem',
  			'rounded-22': '1.375rem',
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".event-all": {
          "pointer-events": "all",
        },
        ".event-none": {
          "pointer-events": "none",
        },
      });
    },
    function ({ addUtilities }) {
      const newUtilities = {
        ".font-martian": {
          fontFamily: '"Martian Mono", serif',
          fontOpticalSizing: "auto",
          fontWeight: "<weight>",
          fontStyle: "normal",
          fontVariationSettings: '"wdth" <width>',
        },
        ".font-jersey": {
          fontFamily: '"Jersey 25", sans-serif',
          fontWeight: "400",
          fontStyle: "normal",
        },
      };
      addUtilities(newUtilities, ["responsive", "hover"]);
    },
      require("tailwindcss-animate")
],
};
export default config;
