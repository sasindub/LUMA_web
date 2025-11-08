import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import heroPrimary from '../assets/hero2.jpg'
import heroSecondary from '../assets/hero3.jpg'

const heroStats = [
	{ value: '120+', label: 'Signature Shoots a Year' },
	{ value: '38', label: 'Global Brand Collaborations' },
	{ value: '4.9', label: 'Client Experience Rating' },
]

function scrollToSection(id: string) {
	const el = document.getElementById(id)
	if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Hero() {
	const navigate = useNavigate()

	return (
		<section id="top" className="relative isolate overflow-hidden bg-void text-mist">
			<div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#ff1f4d29,transparent_62%)]" />
			<div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#ff1f4d1f,transparent_70%)] blur-3xl" />
			<div className="container-xl grid min-h-[80dvh] items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr]">
				<div className="space-y-7">
					<motion.span
						initial={{ opacity: 0, y: -8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-night/70 px-4 py-2 text-[0.6rem] uppercase tracking-[0.35em] text-mist/70"
					>
						Cinematic Story Architects
					</motion.span>
					<motion.h1
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.75, ease: 'easeOut' }}
						className="font-display text-[clamp(2.6rem,5vw,3.9rem)] leading-tight text-mist"
					>
						Capturing Tomorrow's Iconic Moments
					</motion.h1>
					<motion.p
						initial={{ opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.75, delay: 0.15 }}
						className="max-w-xl text-base text-mist/70 sm:text-lg"
					>
						LUMA crafts immersive visuals for brands, weddings, and modern tastemakers through cinematic direction, editorial precision, and experiences designed for the future.
					</motion.p>
					<div className="flex flex-wrap gap-4">
						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => scrollToSection('showcase')}
							className="rounded-full bg-scarlet px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-void shadow-[0_18px_50px_rgba(255,31,77,0.55)] transition hover:bg-scarletSoft"
						>
							View Portfolio
						</motion.button>
						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => navigate('/gallery')}
							className="rounded-full border border-white/10 px-6 py-3 text-xs uppercase tracking-[0.35em] text-mist/80 transition hover:border-scarlet hover:text-scarlet"
						>
							Explore Gallery
						</motion.button>
						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => scrollToSection('contact')}
							className="rounded-full border border-scarlet/50 px-6 py-3 text-xs uppercase tracking-[0.35em] text-scarlet transition hover:bg-scarlet hover:text-void"
						>
							Book Session
						</motion.button>
					</div>
					<div className="grid gap-6 pt-8 sm:flex sm:flex-wrap">
						{heroStats.map((stat) => (
							<div key={stat.label} className="min-w-[170px] rounded-2xl border border-white/10 bg-night/80 px-6 py-5 text-sm shadow-[0_12px_35px_rgba(0,0,0,0.4)]">
								<div className="text-3xl font-semibold text-scarlet">{stat.value}</div>
								<div className="mt-1 text-xs uppercase tracking-[0.3em] text-mist/60">{stat.label}</div>
							</div>
						))}
					</div>
				</div>
				<div className="relative hidden justify-center lg:flex">
					<div className="relative flex items-end gap-6">
						<motion.figure
							initial={{ opacity: 0, x: 30 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, ease: 'easeOut' }}
							className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-night/70 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur"
						>
							<img src={heroPrimary} alt="Featured portrait" loading="lazy" className="h-[420px] w-[300px] object-cover" />
						</motion.figure>
						<motion.figure
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.85, delay: 0.12, ease: 'easeOut' }}
							className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-night/70 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur"
						>
							<img src={heroSecondary} alt="Editorial capture" loading="lazy" className="h-[470px] w-[320px] object-cover" />
						</motion.figure>
						<div className="pointer-events-none absolute -left-10 top-8 hidden h-20 w-20 rounded-full border border-scarlet/40 lg:block" />
						<div className="pointer-events-none absolute -right-16 bottom-4 hidden h-24 w-24 rounded-full bg-scarletSoft/20 blur-3xl lg:block" />
					</div>
				</div>
			</div>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 1.2 }}
				className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center text-[0.6rem] uppercase tracking-[0.4em] text-mist/60 sm:flex"
			>
				<span>Scroll</span>
				<span className="mt-2 h-8 w-px animate-bounce bg-scarlet/50" />
			</motion.div>
		</section>
	)
}
