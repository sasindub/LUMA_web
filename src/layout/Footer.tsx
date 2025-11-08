const links = [
	{ label: 'About', id: 'about' },
	{ label: 'Showcase', id: 'showcase' },
	{ label: 'Services', id: 'services' },
	{ label: 'FAQ', id: 'faq' },
	{ label: 'Contact', id: 'contact' },
]

function scrollToSection(id: string) {
	const el = document.getElementById(id)
	if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Footer() {
	return (
		<footer className="relative overflow-hidden border-t border-white/10 bg-void/95 py-16 text-sm text-mist">
			<div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,31,77,0.2),transparent_60%)]" />
			<div className="container-xl grid gap-10 md:grid-cols-2 lg:grid-cols-4">
				<div>
					<div className="font-display text-xl uppercase tracking-[0.3em] text-mist">LUMA</div>
					<p className="mt-3 max-w-sm text-sm text-mist/70">
						Capturing light, sculpting emotion, and delivering cinematic stories for visionaries.
					</p>
				</div>
				<div>
					<div className="mb-4 text-xs uppercase tracking-[0.3em] text-mist/60">Navigate</div>
					<ul className="space-y-3">
						{links.map((link) => (
							<li key={link.id}>
								<button onClick={() => scrollToSection(link.id)} className="text-sm text-mist/60 transition hover:text-scarlet">
									{link.label}
								</button>
							</li>
						))}
					</ul>
				</div>
				<div>
					<div className="mb-4 text-xs uppercase tracking-[0.3em] text-mist/60">Studio</div>
					<ul className="space-y-2 text-mist/70">
						<li>hello@luma.studio</li>
						<li>+1 (555) 012-3456</li>
						<li>415 Aurora Lane, New York</li>
					</ul>
				</div>
				<div>
					<div className="mb-4 text-xs uppercase tracking-[0.3em] text-mist/60">Connect</div>
					<div className="flex flex-wrap gap-3 text-sm">
						<a href="#" className="hover:text-scarlet">Instagram</a>
						<a href="#" className="hover:text-scarlet">Behance</a>
						<a href="#" className="hover:text-scarlet">Pinterest</a>
						<a href="#" className="hover:text-scarlet">TikTok</a>
					</div>
				</div>
			</div>
			<div className="container-xl mt-12 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs uppercase tracking-[0.3em] text-mist/50 md:flex-row md:items-center md:justify-between">
				<span>© {new Date().getFullYear()} LUMA Studio. All rights reserved.</span>
				<span>Crafted for the visionaries of tomorrow.</span>
			</div>
		</footer>
	)
}


