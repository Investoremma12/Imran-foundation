import { useInView } from '../hooks/useInView';

const INITIATIVES = [
	{
		year: '2025',
		title: 'Bursary & Scholarship Award',
		desc: 'The Imran Foundation 2025 Bursary/Scholarship for Indigenous Students of Akesan Town, Alimosho LGA, Lagos State — supporting deserving students in Higher Institutions.',
		badge: 'Education',
		badgeColor: '#1e3a5f',
	},
	{
		year: '2024',
		title: 'Imran Innovations Award',
		desc: 'Empowering Indigenous Students of Akesan Town — the 2024 cycle expanded coverage and award amounts, reaching more students across tertiary institutions in Nigeria.',
		badge: 'Scholarship',
		badgeColor: '#d4580a',
	},
	{
		year: '2023',
		title: 'Community Development Fund',
		desc: 'Supporting infrastructure and youth development across Ayobo and Akesan communities — roofing public buildings and investing in grassroots development in Alimosho.',
		badge: 'Community',
		badgeColor: '#1e3a5f',
	},
];

export default function Foundation() {
	const { ref, inView } = useInView();
	const { ref: ref2, inView: inView2 } = useInView();

	return (
		<section
			id="foundation"
			className="py-24 bg-[#0f1f35] text-white overflow-hidden"
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div
					ref={ref}
					className={`grid lg:grid-cols-2 gap-16 items-center mb-20 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
				>
					<div>
						<span className="inline-block text-[#d4580a] text-xs font-black uppercase tracking-[4px] mb-5">
							Beyond Roofing
						</span>
						<h2
							className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
							style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
						>
							The Imran
							<span className="text-[#d4580a] block">Foundation.</span>
						</h2>
						<p className="text-white/60 text-lg leading-relaxed mb-6">
							We don't just build roofs — we build futures. The Imran Foundation
							is our commitment to the communities that shaped us. Through
							annual scholarships and bursary awards, we invest in the next
							generation of Akesan Town, Alimosho.
						</p>
						<p className="text-white/50 leading-relaxed mb-8">
							Every year, indigenous students of Akesan Town pursuing higher
							education are selected for financial support — because a good roof
							over your head and a future worth building go hand in hand.
						</p>
						<a
							href="https://imranroofing.com.ng"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 border border-[#d4580a]/50 hover:border-[#d4580a] text-[#d4580a] hover:bg-[#d4580a] hover:text-white font-black text-sm px-6 py-3 rounded-lg transition-all duration-200"
						>
							Learn About the Foundation
							<svg
								className="w-4 h-4"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								strokeWidth={2.5}
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
								/>
							</svg>
						</a>
					</div>

					{/* Right — image */}
					<div className="relative">
						<div className="aspect-4/3 rounded-2xl overflow-hidden">
							<img
								src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80"
								alt="Students receiving scholarship"
								className="w-full h-full object-cover opacity-80"
							/>
							<div className="absolute inset-0 bg-linear-to-br from-[#0f1f35]/40 to-transparent" />
						</div>
						{/* Decorative corner bracket */}
						<div className="absolute -top-3 -right-3 w-16 h-16 border-t-4 border-r-4 border-[#d4580a] rounded-tr-2xl" />
						<div className="absolute -bottom-3 -left-3 w-16 h-16 border-b-4 border-l-4 border-[#d4580a] rounded-bl-2xl" />
					</div>
				</div>

				{/* Timeline */}
				<div
					ref={ref2}
					className={`transition-all duration-700 ${inView2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
				>
					<h3 className="text-xl font-black text-white/80 uppercase tracking-widest mb-8 text-center">
						Foundation Timeline
					</h3>
					<div className="relative">
						{/* Vertical line */}
						<div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2" />

						<div className="flex flex-col gap-8">
							{INITIATIVES.map(
								({ year, title, desc, badge, badgeColor }, i) => (
									<div
										key={year}
										className={`relative flex gap-6 sm:gap-0 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} transition-all duration-500`}
										style={{ transitionDelay: `${i * 150}ms` }}
									>
										{/* Content */}
										<div
											className={`flex-1 pl-14 sm:pl-0 ${i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12'}`}
										>
											<div
												className={`inline-flex items-center gap-2 mb-3 ${i % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}
											>
												<span
													className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded text-white"
													style={{ backgroundColor: badgeColor }}
												>
													{badge}
												</span>
												<span className="text-white/30 text-sm font-bold">
													{year}
												</span>
											</div>
											<h4 className="text-white font-black text-lg mb-2">
												{title}
											</h4>
											<p className="text-white/50 text-sm leading-relaxed max-w-sm">
												{desc}
											</p>
										</div>

										{/* Dot */}
										<div className="absolute left-6 sm:left-1/2 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-[#d4580a] border-4 border-[#0f1f35] shadow-lg shadow-[#d4580a]/30 z-10" />

										{/* Spacer for opposite side */}
										<div className="flex-1 hidden sm:block" />
									</div>
								),
							)}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
