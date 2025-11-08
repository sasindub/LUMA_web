import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, FreeMode } from 'swiper/modules'
import 'swiper/css'

const logos = [
	{ name: 'Amazon', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
	{ name: 'Nike', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg' },
	{ name: 'Adobe', src: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Adobe_Corporate_logo.svg' },
	{ name: 'Airbnb', src: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg' },
	{ name: 'Spotify', src: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg' },
	{ name: 'Tesla', src: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg' },
	{ name: 'Vogue', src: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Vogue_logo.svg' },
	{ name: 'Dior', src: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Christian_Dior_logo.svg' },
]

export default function ClientCarousel() {
	return (
		<section id="clients" className="bg-night/60 py-10 backdrop-blur">
			<div className="container-xl">
				<div className="mb-6 flex items-center justify-between">
					<h3 className="text-xs uppercase tracking-[0.4em] text-mist/50">Trusted Collaborations</h3>
					<span className="text-xs text-mist/40">Fashion · Luxury · Lifestyle · Tech</span>
				</div>
				<Swiper
					modules={[Autoplay, FreeMode]}
					freeMode
					autoplay={{ delay: 0, disableOnInteraction: false }}
					speed={3200}
					loop
					slidesPerView={2}
					breakpoints={{ 640: { slidesPerView: 3 }, 768: { slidesPerView: 4 }, 1024: { slidesPerView: 6 } }}
					className="opacity-90"
				>
					{logos.map((logo) => (
						<SwiperSlide key={logo.name}>
							<div className="flex h-28 select-none items-center justify-center rounded-2xl border border-white/5 bg-void/80 p-6 text-center shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition hover:scale-[1.02] hover:border-scarlet/60">
								<img src={logo.src} alt={`${logo.name} logo`} className="h-12 w-auto opacity-80 transition hover:opacity-100" loading="lazy" />
							</div>
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</section>
	)
}

