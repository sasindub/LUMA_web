import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import Testimonials from '../components/Testimonials'
import ClientCarousel from '../components/ClientCarousel'

const dnaHighlights = [
	{
		title: 'Narrative-first direction',
		description: 'End-to-end creative direction, concept development, and on-set art orchestration.',
	},
	{
		title: 'Future-ready production',
		description: 'Hybrid analog + digital pipelines, volumetric lighting, and cinematic color science.',
	},
	{
		title: 'Immersive delivery',
		description: 'Editorial-grade retouching, motion cutdowns, and interactive story experiences.',
	},
]

const showcaseShots = [
	{
		image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1600&auto=format&fit=crop',
		label: 'Editorial · Paris',
	},
	{
		image: 'https://images.unsplash.com/photo-1512427691650-1e0c2f9a1264?q=80&w=1600&auto=format&fit=crop',
		label: 'Campaign · Milan',
	},
	{
		image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1600&auto=format&fit=crop',
		label: 'Portrait · Tokyo',
	},
	{
		image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1600&auto=format&fit=crop',
		label: 'Lifestyle · Barcelona',
	},
	{
		image: 'https://images.unsplash.com/photo-1511288590170-3e94b08b7bbf?q=80&w=1600&auto=format&fit=crop',
		label: 'Wedding · Lake Como',
	},
	{
		image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop',
		label: 'Commercial · New York',
	},
]

const services = [
	{
		title: 'Brand & Campaign Systems',
		description: 'Flagship launches, omnichannel narrative assets, and global creative direction.',
	},
	{
		title: 'Editorial & Portrait Labs',
		description: 'Iconic portraiture, analog-inspired treatments, and sculpted lighting setups.',
	},
	{
		title: 'Wedding & Destination Stories',
		description: 'Curated multi-day coverage with cinematic storytelling for modern romantics.',
	},
	{
		title: 'Experiential & Event Coverage',
		description: 'Immersive event documentation with live content walls and real-time deliverables.',
	},
]

const process = [
	{ step: '01', title: 'Discovery Lab', desc: 'We unpack your vision, audience, and emotional targets.' },
	{ step: '02', title: 'Look Development', desc: 'Mood boards, lighting tests, and stylistic treatments.' },
	{ step: '03', title: 'Production', desc: 'Precision-led shoots with cinematic direction and crew.' },
	{ step: '04', title: 'Finishing & Delivery', desc: 'High-polish retouching, motion derivatives, and deployment.' },
]

const team = [
	{
		name: 'Seren Johnson',
		role: 'Lead Photographer',
		image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop',
	},
	{
		name: 'Michael Lee',
		role: 'Creative Director',
		image: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=800&auto=format&fit=crop',
	},
	{
		name: 'David Nguyen',
		role: 'Cinematic Editor',
		image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop',
	},
]

const faqItems = [
	{
		question: 'What is your typical project timeline?',
		answer: 'Most brand and campaign productions span 4-6 weeks from discovery to final delivery, with agile sprints for hero assets in under two weeks.',
	},
	{
		question: 'Do you travel for destination shoots?',
		answer: 'Absolutely. Our team has produced in 24 countries and handles logistics, scouting, and international crew alignment.',
	},
	{
		question: 'How do you deliver final assets?',
		answer: 'You receive a bespoke delivery suite with curated selects, retouched master files, social cutdowns, and motion snippets ready for deployment.',
	},
	{
		question: 'Can you integrate with our creative team?',
		answer: 'We collaborate with in-house creative, brand strategists, and agencies, operating as an extension of your team from concept to wrap.',
	},
]

export default function Home() {
	const [openFaq, setOpenFaq] = useState<number | null>(0)
	const navigate = useNavigate()
	const location = useLocation()

	useEffect(() => {
		const target = (location.state as { scrollTo?: string } | null)?.scrollTo
		if (target) {
			setTimeout(() => {
				document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
			}, 80)
			navigate('.', { replace: true, state: {} })
		}
	}, [location.state, navigate])

	return (
		<>
			<Hero />

			<section id="about" className="relative overflow-hidden bg-obsidian py-24">
				<div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#ff1f4d26,transparent_65%)]" />
				<div className="container-xl grid gap-14 lg:grid-cols-[1fr_0.9fr]">
					<div className="space-y-6">
						<motion.p
							initial={{ opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
							className="text-xs uppercase tracking-[0.4em] text-scarlet/60"
						>
							Our DNA
						</motion.p>
						<motion.h2
							initial={{ opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.7, ease: 'easeOut' }}
							className="font-display text-3xl text-mist sm:text-4xl"
						>
							Art engineered for emotion and identity.
						</motion.h2>
						<motion.p
							initial={{ opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.7, delay: 0.1 }}
							className="max-w-xl text-sm text-mist/65"
						>
							We merge cinematic lighting, advanced post-production, and human storytelling to craft visuals that resonate on every platform.
						</motion.p>
						<div className="grid gap-6 sm:grid-cols-3">
							{dnaHighlights.map((item) => (
								<div key={item.title} className="rounded-3xl border border-white/5 bg-night/70 p-6 text-sm text-mist/70 shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
									<div className="text-xs uppercase tracking-[0.35em] text-scarlet/60">{item.title}</div>
									<p className="mt-3 text-mist/60">{item.description}</p>
								</div>
							))}
						</div>
					</div>
					<motion.div
						initial={{ opacity: 0, scale: 0.96 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 0.7 }}
						className="relative rounded-[3rem] border border-white/10 bg-night/70 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
					>
						<img
							src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1600&auto=format&fit=crop"
							alt="Behind the scenes"
							loading="lazy"
							className="h-[22rem] w-full rounded-[2.5rem] object-cover"
						/>
						<div className="absolute bottom-6 left-8 text-xs uppercase tracking-[0.35em] text-scarlet/70">Aurora Stage · LUMA Studios</div>
					</motion.div>
				</div>
			</section>

			<section id="showcase" className="bg-void py-24">
				<div className="container-xl space-y-10">
					<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
						<div>
							<p className="text-xs uppercase tracking-[0.4em] text-scarlet/60">Showcase</p>
							<h2 className="font-display text-3xl text-mist sm:text-4xl">Curated frames from recent stories</h2>
						</div>
						<div className="flex gap-4">
							<button
								onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
								className="rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.35em] text-mist/60 transition hover:border-scarlet hover:text-scarlet"
							>
								Book Session
							</button>
							<button
								onClick={() => navigate('/gallery')}
								className="rounded-full bg-scarlet px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-void"
							>
								Explore Full Gallery
							</button>
						</div>
					</div>
					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{showcaseShots.map((shot) => (
							<motion.div
								key={shot.image}
								initial={{ opacity: 0, y: 24 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6 }}
								className="group overflow-hidden rounded-[2.5rem] border border-white/10 bg-night/70 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
							>
								<div className="overflow-hidden">
									<img src={shot.image} alt={shot.label} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
								</div>
								<div className="flex items-center justify-between p-5 text-xs uppercase tracking-[0.4em] text-mist/60">
									<span>{shot.label}</span>
									<span className="text-scarlet/80">View Story</span>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<section id="services" className="bg-obsidian py-24">
				<div className="container-xl space-y-10">
					<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
						<div>
							<p className="text-xs uppercase tracking-[0.4em] text-scarlet/60">Services</p>
							<h2 className="font-display text-3xl text-mist sm:text-4xl">Designed to elevate every chapter</h2>
						</div>
						<button
							onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
							className="rounded-full border border-scarlet/50 px-6 py-3 text-xs uppercase tracking-[0.35em] text-scarlet transition hover:bg-scarlet hover:text-void"
						>
							Start project
						</button>
					</div>
					<div className="grid gap-6 md:grid-cols-2">
						{services.map((service) => (
							<div key={service.title} className="glow-card">
								<h3 className="text-lg text-mist">{service.title}</h3>
								<p className="mt-3 text-sm text-mist/60">{service.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<section id="process" className="bg-void py-24">
				<div className="container-xl space-y-12">
					<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
						<div>
							<p className="text-xs uppercase tracking-[0.4em] text-scarlet/60">Process</p>
							<h2 className="font-display text-3xl text-mist sm:text-4xl">Precision from first light to final delivery</h2>
						</div>
					</div>
					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
						{process.map((step) => (
							<div key={step.step} className="rounded-3xl border border-white/10 bg-night/70 p-6 text-sm text-mist/60">
								<div className="text-xs uppercase tracking-[0.4em] text-scarlet/70">{step.step}</div>
								<h3 className="mt-3 text-mist">{step.title}</h3>
								<p className="mt-2 text-mist/55">{step.desc}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<ClientCarousel />

			<section className="bg-obsidian py-24">
				<div className="container-xl space-y-10">
					<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
						<div>
							<p className="text-xs uppercase tracking-[0.4em] text-scarlet/60">Team</p>
							<h2 className="font-display text-3xl text-mist sm:text-4xl">Skilled, passionate, and dedicated</h2>
						</div>
						<button
							onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
							className="rounded-full border border-white/10 px-6 py-3 text-xs uppercase tracking-[0.35em] text-mist/70 transition hover:border-scarlet hover:text-scarlet"
						>
							Meet the studio
						</button>
					</div>
					<div className="grid gap-6 md:grid-cols-3">
						{team.map((member) => (
							<div key={member.name} className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-night/70 shadow-[0_24px_70px_rgba(0,0,0,0.4)]">
								<img src={member.image} alt={member.name} loading="lazy" className="aspect-[3/4] w-full object-cover" />
								<div className="p-5">
									<div className="text-mist">{member.name}</div>
									<div className="mt-1 text-xs uppercase tracking-[0.35em] text-mist/50">{member.role}</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			<Testimonials />

			<section id="faq" className="bg-obsidian py-24">
				<div className="container-xl grid gap-10 lg:grid-cols-[0.95fr_1fr]">
					<div className="space-y-6">
						<p className="text-xs uppercase tracking-[0.4em] text-scarlet/60">FAQs</p>
						<h2 className="font-display text-3xl text-mist sm:text-4xl">Everything you want to know</h2>
						<p className="max-w-md text-sm text-mist/60">
							From destination logistics to cinematic post workflows, we ensure every detail is orchestrated with precision and care.
						</p>
					</div>
					<div className="space-y-4">
						{faqItems.map((item, idx) => {
							const isOpen = openFaq === idx
							return (
								<div
									key={item.question}
									className="rounded-3xl border border-white/10 bg-night/70 p-6 text-sm text-mist/70 shadow-[0_18px_55px_rgba(0,0,0,0.35)]"
								>
									<button
										onClick={() => setOpenFaq(isOpen ? null : idx)}
										className="flex w-full items-center justify-between text-left text-base text-mist"
									>
										<span>{item.question}</span>
										<span className="ml-4 text-scarlet">{isOpen ? '−' : '+'}</span>
									</button>
									{isOpen && <p className="mt-3 text-sm text-mist/60">{item.answer}</p>}
								</div>
							)
						})}
					</div>
				</div>
			</section>

			<section id="contact" className="relative overflow-hidden bg-void py-24">
				<div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,31,77,0.2),transparent_70%)]" />
				<div className="container-xl grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
					<div className="space-y-6">
						<p className="text-xs uppercase tracking-[0.4em] text-scarlet/60">Contact</p>
						<h2 className="font-display text-3xl text-mist sm:text-4xl">Let’s create something undeniable</h2>
						<p className="max-w-md text-sm text-mist/60">
							Share your vision, upcoming launch, or dream celebration. We’ll craft a tailored proposal within 48 hours.
						</p>
						<div className="grid gap-4 text-sm text-mist/70">
							<span>hello@luma.studio</span>
							<span>+1 (555) 012-3456</span>
							<span>415 Aurora Lane, New York</span>
							<div className="flex gap-4 text-xs uppercase tracking-[0.35em]">
								<a href="#" className="text-mist/60 transition hover:text-scarlet">Instagram</a>
								<a href="#" className="text-mist/60 transition hover:text-scarlet">Behance</a>
								<a href="#" className="text-mist/60 transition hover:text-scarlet">Pinterest</a>
								<a href="https://wa.me/15550123456" className="text-mist/60 transition hover:text-scarlet">WhatsApp</a>
							</div>
						</div>
					</div>
					<div className="rounded-[3rem] border border-white/10 bg-night/80 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
						<form
							onSubmit={(e) => {
								e.preventDefault()
								const form = new FormData(e.currentTarget)
								if (!(form.get('name') && form.get('email') && form.get('message'))) {
									alert('Please fill in all fields.')
									return
								}
								alert('Thank you. We will reach out shortly.')
								e.currentTarget.reset()
							}}
							className="space-y-5"
						>
							<div>
								<label className="mb-2 block text-xs uppercase tracking-[0.35em] text-mist/60">Name</label>
								<input name="name" className="w-full rounded-2xl border border-white/10 bg-void/60 px-4 py-3 text-sm text-mist outline-none transition focus:border-scarlet" />
							</div>
							<div>
								<label className="mb-2 block text-xs uppercase tracking-[0.35em] text-mist/60">Email</label>
								<input type="email" name="email" className="w-full rounded-2xl border border-white/10 bg-void/60 px-4 py-3 text-sm text-mist outline-none transition focus:border-scarlet" />
							</div>
							<div>
								<label className="mb-2 block text-xs uppercase tracking-[0.35em] text-mist/60">Project Details</label>
								<textarea name="message" rows={5} className="w-full rounded-2xl border border-white/10 bg-void/60 px-4 py-3 text-sm text-mist outline-none transition focus:border-scarlet" />
							</div>
							<button className="w-full rounded-full bg-scarlet px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-void">Submit</button>
						</form>
					</div>
				</div>
			</section>
		</>
	)
}


