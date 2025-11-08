import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const categories = [
	{ id: 'all', title: 'All Stories', subtitle: 'Every chapter in a single stream', cover: 'https://images.unsplash.com/photo-1511288590170-3e94b08b7bbf?q=80&w=1400&auto=format&fit=crop' },
	{ id: 'commercial', title: 'Commercial', subtitle: 'Product, campaign, fashion', cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop' },
	{ id: 'weddings', title: 'Weddings', subtitle: 'Destination romance & celebrations', cover: 'https://images.unsplash.com/photo-1520854221050-0f4caff449fb?q=80&w=1400&auto=format&fit=crop' },
	{ id: 'portraits', title: 'Portraits', subtitle: 'Editorial and character studies', cover: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1400&auto=format&fit=crop' },
	{ id: 'lifestyle', title: 'Lifestyle', subtitle: 'Moments in motion', cover: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1400&auto=format&fit=crop' },
]

const imagePool: Record<string, string[]> = {
	commercial: [
		'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200&auto=format&fit=crop',
	],
	weddings: [
		'https://images.unsplash.com/photo-1520854221050-0f4caff449fb?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1511288590170-3e94b08b7bbf?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1525268771113-32d9e9021a97?q=80&w=1200&auto=format&fit=crop',
	],
	portraits: [
		'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop',
	],
	lifestyle: [
		'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
	],
}

export default function Gallery() {
	const navigate = useNavigate()
	const [selected, setSelected] = useState('all')

	const galleryImages = useMemo(() => {
		if (selected === 'all') {
			return Object.values(imagePool).flat()
		}
		return imagePool[selected as keyof typeof imagePool] || []
	}, [selected])

	return (
		<section className="min-h-dvh bg-night text-mist">
			<div className="container-xl py-24">
				<div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
					<div>
						<p className="text-xs uppercase tracking-[0.4em] text-scarlet/60">Gallery</p>
						<h1 className="mt-3 font-display text-3xl sm:text-4xl">Immersive stories, captured frame by frame.</h1>
						<p className="mt-3 max-w-2xl text-sm text-mist/70">
							Curated like a smart gallery—tap a collection to reveal every moment, then dive into the mosaic below. Designed to feel like holding a premium photo roll in your hands.
						</p>
					</div>
					<button
						onClick={() => navigate('/')}
						className="self-start rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.35em] text-mist/70 transition hover:border-scarlet hover:text-scarlet"
					>
						Back to Studio
					</button>
				</div>

				<div className="mt-12 grid gap-6 md:grid-cols-4">
					{categories.map((category) => (
						<motion.button
							key={category.id}
							onClick={() => setSelected(category.id)}
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							className={`overflow-hidden rounded-3xl border ${selected === category.id ? 'border-scarlet shadow-[0_20px_60px_rgba(255,31,77,0.3)]' : 'border-white/10'} text-left`}
						>
							<div className="aspect-[4/5] w-full overflow-hidden">
								<img src={category.cover} alt={category.title} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
							</div>
							<div className="space-y-1 px-5 py-4">
								<p className="text-xs uppercase tracking-[0.35em] text-scarlet/70">{category.title}</p>
								<p className="text-sm text-mist/60">{category.subtitle}</p>
							</div>
						</motion.button>
					))}
				</div>

				<div className="mt-14">
					<p className="text-xs uppercase tracking-[0.4em] text-mist/50">
						Showing {selected === 'all' ? 'all collections' : `${selected} stories`} · {galleryImages.length} frames
					</p>
					<div className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
						{galleryImages.map((image, idx) => (
							<div key={image + idx} className="mb-4 break-inside-avoid overflow-hidden rounded-[1.8rem] border border-white/10 bg-night/80 shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
								<img src={image} alt="Gallery item" loading="lazy" className="w-full object-cover" />
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}


