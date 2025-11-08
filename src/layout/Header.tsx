import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logoIcon from '../assets/icon.png'

const sections = [
	{ id: 'about', label: 'About' },
	{ id: 'showcase', label: 'Showcase' },
	{ id: 'services', label: 'Services' },
	{ id: 'faq', label: 'FAQ' },
	{ id: 'contact', label: 'Contact' },
]

function scrollToSection(id: string) {
	const el = document.getElementById(id)
	if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Header() {
	const [scrolled, setScrolled] = useState(false)
	const [open, setOpen] = useState(false)
	const location = useLocation()
	const navigate = useNavigate()

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 24)
		onScroll()
		window.addEventListener('scroll', onScroll)
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	useEffect(() => {
		setOpen(false)
	}, [location.pathname])

	const handleSection = (id: string) => {
		if (location.pathname !== '/') {
			navigate('/', { state: { scrollTo: id } })
		} else {
			scrollToSection(id)
		}
	}

	return (
		<header
			className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
				scrolled
					? 'border-b border-white/5 bg-void/85 shadow-[0_16px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl'
					: 'bg-transparent'
			}`}
		>
			<div className="container-xl flex h-20 items-center justify-between">
				<Link to="/" className="flex items-center gap-3" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
					<img
						src={logoIcon}
						alt="LUMA logo"
						className="h-11 w-11 rounded-full object-cover shadow-[0_0_25px_rgba(255,31,77,0.45)]"
					/>
				</Link>

				<nav className="hidden items-center gap-7 lg:flex">
					{sections.map((item) => (
						<button
							key={item.id}
							onClick={() => handleSection(item.id)}
							className="text-xs uppercase tracking-[0.35em] text-mist/70 transition hover:text-scarlet"
						>
							{item.label}
						</button>
					))}
				</nav>

				<div className="hidden items-center gap-4 lg:flex">
					<button
						onClick={() => navigate('/gallery')}
						className="rounded-full border border-scarlet/50 px-4 py-2 text-[0.65rem] uppercase tracking-[0.35em] text-mist/80 transition hover:bg-scarlet hover:text-void"
					>
						Explore
					</button>
					<Link
						to="/gallery"
						className="rounded-full border border-white/10 px-4 py-2 text-[0.65rem] uppercase tracking-[0.35em] text-mist/80 transition hover:border-scarlet hover:text-scarlet"
					>
						Gallery
					</Link>
					<button
						onClick={() => handleSection('contact')}
						className="rounded-full bg-scarlet px-5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-void shadow-[0_18px_40px_rgba(255,31,77,0.55)] transition hover:bg-scarletSoft"
					>
						Book Now
					</button>
				</div>

				<button
					className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-mist lg:hidden"
					onClick={() => setOpen((prev) => !prev)}
				>
					{open ? <X size={18} /> : <Menu size={18} />}
				</button>
			</div>

			{open && (
				<div className="lg:hidden">
					<div className="container-xl space-y-4 pb-8">
						{sections.map((item) => (
							<button
								key={item.id}
								onClick={() => {
									handleSection(item.id)
									setOpen(false)
								}}
								className="block w-full rounded-xl border border-white/10 px-4 py-3 text-left text-xs uppercase tracking-[0.35em] text-mist/80 transition hover:border-scarlet hover:text-scarlet"
							>
								{item.label}
							</button>
						))}
						<button
							onClick={() => {
								navigate('/gallery')
								setOpen(false)
							}}
							className="block rounded-xl border border-scarlet/60 px-4 py-3 text-center text-xs uppercase tracking-[0.35em] text-mist transition hover:bg-scarlet hover:text-void"
						>
							Explore Gallery
						</button>
						<Link
							to="/gallery"
							onClick={() => setOpen(false)}
							className="block rounded-xl border border-white/10 px-4 py-3 text-center text-xs uppercase tracking-[0.35em] text-mist/80 transition hover:border-scarlet hover:text-scarlet"
						>
							View Gallery Page
						</Link>
						<button
							onClick={() => {
								handleSection('contact')
								setOpen(false)
						}}
							className="block w-full rounded-xl bg-scarlet px-4 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-void"
						>
							Book Now
						</button>
					</div>
				</div>
			)}
		</header>
	)
}


