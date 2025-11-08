import { useEffect, useState } from 'react'

const testimonials = [
	{
		quote: 'LUMA transformed our product line into an evocative narrative that felt premium, modern, and unmistakably our brand.',
		name: 'Elena Ruiz',
		title: 'Creative Director · NOVA Beauty',
	},
	{
		quote: 'Every frame felt intentional. The team engineered light and movement that elevated our global launch.',
		name: 'Marcus Chen',
		title: 'Head of Brand · VØLT Mobility',
	},
	{
		quote: 'They captured our wedding with an editorial soul—cinematic yet deeply personal. The experience was flawless.',
		name: 'Amelia & Noah',
		title: 'Destination Wedding, Lake Como',
	},
]

export default function Testimonials() {
	const [index, setIndex] = useState(0)

	useEffect(() => {
		const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5200)
		return () => clearInterval(id)
	}, [])

	return (
		<section id="testimonials" className="relative overflow-hidden bg-void py-24">
			<div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,31,77,0.15),transparent_70%)]" />
			<div className="container-xl grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
				<div className="space-y-6">
					<p className="text-xs uppercase tracking-[0.4em] text-scarlet/60">Testimonials</p>
					<h2 className="font-display text-3xl text-mist sm:text-4xl">What our collaborators feel</h2>
					<p className="max-w-md text-sm text-mist/60">
						Micro-directed shoots, cinematic lighting ecosystems, and advanced post-production define every LUMA experience.
					</p>
				</div>
				<div className="relative">
					<div className="glow-card min-h-[18rem]">
						<p className="text-lg leading-relaxed text-mist/90">
							“{testimonials[index].quote}”
						</p>
						<div className="mt-6 text-sm font-medium text-mist/80">
							{testimonials[index].name}
						</div>
						<div className="text-xs uppercase tracking-[0.3em] text-mist/50">{testimonials[index].title}</div>
					</div>
					<div className="mt-6 flex gap-3">
						{testimonials.map((_, dotIndex) => (
							<button
								key={dotIndex}
								onClick={() => setIndex(dotIndex)}
								className={`h-2 w-10 rounded-full transition ${index === dotIndex ? 'bg-scarlet' : 'bg-white/20 hover:bg-white/40'}`}
							>
								<span className="sr-only">Go to testimonial {dotIndex + 1}</span>
							</button>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}


