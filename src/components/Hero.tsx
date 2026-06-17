import { useEffect, useState } from 'react';

const TAGLINES = [
	{ top: 'Built to Last.', bottom: 'Roofed to Protect.' },
	{ top: "Lagos' Most", bottom: 'Trusted Roofers.' },
	{ top: 'Quality Roofing.', bottom: 'Zero Compromise.' },
];

export default function Hero() {
	const [idx, setIdx] = useState(0);
	const [fade, setFade] = useState(true);

	useEffect(() => {
		const t = setInterval(() => {
			setFade(false);
			setTimeout(() => {
				setIdx((i) => (i + 1) % TAGLINES.length);
				setFade(true);
			}, 350);
		}, 4500);
		return () => clearInterval(t);
	}, []);

	const scrollTo = (id: string) =>
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

	return (
		<section
			id="home"
			className="relative min-h-screen flex items-center overflow-hidden bg-[#0a1628]"
		>
			{/* Corrugated steel texture overlay */}
			<div
				className="absolute inset-0 opacity-[0.06]"
				style={{
					backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent 0px,
            transparent 18px,
            rgba(255,255,255,0.8) 18px,
            rgba(255,255,255,0.8) 20px,
            transparent 20px,
            transparent 22px,
            rgba(255,255,255,0.4) 22px,
            rgba(255,255,255,0.4) 24px
          )`,
				}}
			/>

			{/* Radial ambient glow */}
			<div
				className="absolute top-1/3 left-1/4 w-150 h-150 rounded-full opacity-10"
				style={{
					background: 'radial-gradient(circle, #d4580a 0%, transparent 70%)',
				}}
			/>
			<div
				className="absolute bottom-0 right-0 w-100 h-100 rounded-full opacity-8"
				style={{
					background: 'radial-gradient(circle, #1e3a5f 0%, transparent 70%)',
				}}
			/>

			{/* Roof silhouette at bottom */}
			<div className="absolute bottom-0 left-0 right-0 pointer-events-none">
				<svg
					viewBox="0 0 1440 180"
					preserveAspectRatio="none"
					className="w-full"
					style={{ height: 180 }}
				>
					{/* Background buildings */}
					<rect
						x="0"
						y="100"
						width="120"
						height="80"
						fill="#0f1f35"
						opacity="0.6"
					/>
					<polygon points="0,100 60,60 120,100" fill="#0f1f35" opacity="0.6" />
					<rect
						x="140"
						y="120"
						width="80"
						height="60"
						fill="#0f1f35"
						opacity="0.5"
					/>
					<polygon
						points="140,120 180,85 220,120"
						fill="#0f1f35"
						opacity="0.5"
					/>
					<rect
						x="240"
						y="90"
						width="160"
						height="90"
						fill="#162840"
						opacity="0.7"
					/>
					<polygon points="240,90 320,45 400,90" fill="#162840" opacity="0.7" />
					<rect
						x="420"
						y="110"
						width="100"
						height="70"
						fill="#0f1f35"
						opacity="0.5"
					/>
					<polygon
						points="420,110 470,70 520,110"
						fill="#0f1f35"
						opacity="0.5"
					/>
					{/* Foreground house — hero */}
					<rect x="560" y="80" width="320" height="100" fill="#1e3a5f" />
					<polygon points="540,80 720,15 900,80" fill="#d4580a" opacity="0.9" />
					<rect x="670" y="100" width="60" height="80" fill="#0a1628" />
					<rect
						x="580"
						y="100"
						width="55"
						height="40"
						fill="#0a1628"
						opacity="0.7"
					/>
					<rect
						x="745"
						y="100"
						width="55"
						height="40"
						fill="#0a1628"
						opacity="0.7"
					/>
					{/* More buildings right */}
					<rect
						x="920"
						y="100"
						width="140"
						height="80"
						fill="#162840"
						opacity="0.6"
					/>
					<polygon
						points="920,100 990,55 1060,100"
						fill="#162840"
						opacity="0.6"
					/>
					<rect
						x="1080"
						y="115"
						width="90"
						height="65"
						fill="#0f1f35"
						opacity="0.5"
					/>
					<polygon
						points="1080,115 1125,75 1170,115"
						fill="#0f1f35"
						opacity="0.5"
					/>
					<rect
						x="1200"
						y="90"
						width="240"
						height="90"
						fill="#162840"
						opacity="0.5"
					/>
					<polygon
						points="1200,90 1320,40 1440,90"
						fill="#162840"
						opacity="0.5"
					/>
				</svg>
			</div>

			{/* Content */}
			<div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-48 w-full">
				<div className="max-w-3xl">
					{/* Eyebrow */}
					<div className="inline-flex items-center gap-2 bg-[#d4580a]/15 border border-[#d4580a]/30 text-[#f5853a] text-xs font-bold px-4 py-2 rounded-full mb-8 tracking-widest uppercase">
						<span className="w-1.5 h-1.5 rounded-full bg-[#d4580a] animate-pulse" />
						Ayobo · Alimosho · Lagos State
					</div>

					{/* Animated headline */}
					<div className="mb-6 min-h-35 sm:min-h-40 lg:min-h-50">
						<h1
							className={`font-black leading-[0.95] tracking-tight transition-all duration-350 ${
								fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
							}`}
							style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
						>
							<span className="block text-5xl sm:text-7xl lg:text-[88px] text-white">
								{TAGLINES[idx].top}
							</span>
							<span className="block text-5xl sm:text-7xl lg:text-[88px] text-[#d4580a]">
								{TAGLINES[idx].bottom}
							</span>
						</h1>
					</div>

					<p className="text-white/60 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
						Professional roof installation, inspection, and repair across Lagos.
						Trusted by homeowners and businesses in Alimosho and beyond — with a
						5.0★ Google rating.
					</p>

					{/* CTAs */}
					<div className="flex flex-col sm:flex-row gap-4 mb-16">
						<a
							href="tel:08106487315"
							className="inline-flex items-center justify-center gap-2.5 bg-[#d4580a] hover:bg-[#bf4f09] text-white font-black px-8 py-4 rounded-lg text-base transition-all duration-200 shadow-xl shadow-[#d4580a]/25 hover:-translate-y-1 hover:shadow-[#d4580a]/40"
						>
							<svg
								className="w-5 h-5"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								strokeWidth={2.5}
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z"
								/>
							</svg>
							Get a Free Quote
						</a>
						<button
							onClick={() => scrollTo('services')}
							className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 text-white font-semibold px-8 py-4 rounded-lg text-base transition-all duration-200 hover:-translate-y-1 backdrop-blur-sm"
						>
							Explore Services
							<svg
								className="w-4 h-4"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								strokeWidth={2}
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M19 9l-7 7-7-7"
								/>
							</svg>
						</button>
					</div>

					{/* Proof bar */}
					<div className="flex flex-wrap items-center gap-6">
						{[
							{ val: '5.0★', label: 'Google Rating' },
							{ val: '100%', label: 'Satisfaction Rate' },
							{ val: 'Licensed', label: 'Contractor' },
							{ val: 'Lagos', label: 'Alimosho Based' },
						].map(({ val, label }) => (
							<div key={label} className="flex items-center gap-2">
								<div className="w-1 h-6 bg-[#d4580a] rounded-full" />
								<div>
									<p className="text-white font-black text-sm leading-none">
										{val}
									</p>
									<p className="text-white/40 text-xs mt-0.5">{label}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
