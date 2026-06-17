import { useInView } from '../hooks/useInView';

const SERVICES = [
	{
		title: 'Roof Installation',
		desc: "Full roof installation from structural framing to final finish. We work with long-span aluminium, stone-coated steel, and zinc roofing — all weather-sealed and built to last decades in Lagos's climate.",
		points: [
			'Long-span aluminium',
			'Stone-coated steel sheets',
			'Zinc and galvanised iron',
			'Structural timber works',
		],
		icon: (
			<svg
				className="w-8 h-8"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.6}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
				/>
			</svg>
		),
		accent: '#d4580a',
	},
	{
		title: 'Roof Inspection',
		desc: 'Thorough roof assessment before buying, selling, or after heavy rainfall. We identify damage, weak points, rust, and leaks — with a full written report and cost estimate.',
		points: [
			'Pre-purchase surveys',
			'Post-storm damage check',
			'Leak source identification',
			'Written inspection report',
		],
		icon: (
			<svg
				className="w-8 h-8"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.6}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
				/>
			</svg>
		),
		accent: '#1e3a5f',
	},
	{
		title: 'Roof Repair',
		desc: 'Fast, reliable repair work — from single sheet replacements to full reroofing after storm damage. Emergency call-outs available across Alimosho, Ayobo, and surrounding Lagos areas.',
		points: [
			'Sheet replacement',
			'Leak sealing & waterproofing',
			'Fascia & gutter repair',
			'Emergency call-outs',
		],
		icon: (
			<svg
				className="w-8 h-8"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.6}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
				/>
			</svg>
		),
		accent: '#d4580a',
	},
];

export default function Services() {
	const { ref, inView } = useInView();

	return (
		<section id="services" className="py-24 bg-[#f5f4f2]">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div
					ref={ref}
					className={`max-w-2xl mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
				>
					<span className="inline-block text-[#d4580a] text-xs font-black uppercase tracking-[4px] mb-4">
						What We Do
					</span>
					<h2
						className="text-4xl sm:text-5xl font-black text-[#0f1f35] leading-tight mb-4"
						style={{
							fontFamily: "'Bebas Neue', Impact, sans-serif",
							letterSpacing: '-0.02em',
						}}
					>
						Three Core Services.
						<br />
						<span className="text-[#d4580a]">All Done Right.</span>
					</h2>
					<p className="text-gray-600 text-lg leading-relaxed">
						Whether you need a brand-new roof, a health check, or an urgent
						repair — our licensed team handles it all with precision and
						integrity.
					</p>
				</div>

				{/* Cards */}
				<div className="grid md:grid-cols-3 gap-6">
					{SERVICES.map(({ title, desc, points, icon, accent }, i) => (
						<div
							key={title}
							className={`group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-400 hover:-translate-y-2 ${
								inView
									? 'opacity-100 translate-y-0'
									: 'opacity-0 translate-y-10'
							}`}
							style={{ transitionDelay: `${i * 120 + 200}ms` }}
						>
							{/* Top accent bar */}
							<div className="h-1 w-full" style={{ backgroundColor: accent }} />

							<div className="p-8">
								{/* Icon */}
								<div
									className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 group-hover:scale-110"
									style={{ backgroundColor: `${accent}15`, color: accent }}
								>
									{icon}
								</div>

								<h3 className="text-xl font-black text-[#0f1f35] mb-3">
									{title}
								</h3>
								<p className="text-gray-500 text-sm leading-relaxed mb-6">
									{desc}
								</p>

								<ul className="flex flex-col gap-2 mb-8">
									{points.map((pt) => (
										<li
											key={pt}
											className="flex items-center gap-2.5 text-sm text-gray-700"
										>
											<span
												className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
												style={{ backgroundColor: `${accent}20` }}
											>
												<svg
													className="w-2.5 h-2.5"
													fill="none"
													viewBox="0 0 24 24"
													stroke={accent}
													strokeWidth={3}
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														d="M5 13l4 4L19 7"
													/>
												</svg>
											</span>
											{pt}
										</li>
									))}
								</ul>

								<a
									href="tel:08106487315"
									className="inline-flex items-center gap-2 font-black text-sm transition-colors duration-200"
									style={{ color: accent }}
								>
									Get a Quote
									<svg
										className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
										strokeWidth={2.5}
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											d="M17 8l4 4m0 0l-4 4m4-4H3"
										/>
									</svg>
								</a>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
