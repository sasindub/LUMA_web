/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./index.html',
		'./src/**/*.{ts,tsx,js,jsx}',
	],
	theme: {
		extend: {
			colors: {
				night: '#03040A',
				obsidian: '#080A12',
				void: '#0E1118',
				graphite: '#181B25',
				carbon: '#1F232E',
				mist: '#E5E7F0',
				mistSoft: '#C4C7D4',
				scarlet: '#FF1F4D',
				scarletSoft: '#FF4D6D',
				ember: '#FF6F61',
				ivory: '#F5F6FB',
			},
			fontFamily: {
				sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
				display: ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
				serif: ['var(--font-playfair)', 'Playfair Display', 'serif'],
			},
			container: {
				center: true,
				padding: {
					DEFAULT: '1rem',
					sm: '1rem',
					md: '2rem',
					lg: '2rem',
					xl: '3rem',
					'2xl': '4rem',
				},
			},
			boxShadow: {
				soft: '0 24px 60px rgba(0,0,0,0.35)',
				neon: '0 0 45px rgba(255,31,77,0.35)',
			},
			keyframes: {
				fadeIn: {
					'0%': { opacity: 0, transform: 'translateY(12px)' },
					'100%': { opacity: 1, transform: 'translateY(0)' },
				},
				float: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-8px)' },
				},
			},
			animation: {
				fadeIn: 'fadeIn 800ms ease-out both',
				float: 'float 6s ease-in-out infinite',
			},
		},
	},
	plugins: [require('@tailwindcss/typography')],
}


