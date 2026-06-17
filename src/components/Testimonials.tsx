import { useInView } from '../hooks/useInView';

const REVIEWS = [
	{
		name: 'Alhaji Musa Adewale',
		role: 'Property Owner, Ayobo',
		initials: 'MA',
		text: 'Imran Foundation re-roofed my duplex in three days flat. Clean work, no mess left behind, and the long-span sheets have held up perfectly through two rainy seasons. I recommend them to everyone.',
		color: '#d4580a',
	},
	{
		name: 'Mrs Folake Adeyemi',
		role: 'Landlord, Akesan',
		initials: 'FA',
		text: "I had a severe leak that two other roofers couldn't fix properly. Imran's team found the actual source within an hour and sorted it the same day. Honest, fast, and professional — that's rare in Lagos.",
		color: '#1e3a5f',
	},
	{
		name: 'Pastor Emmanuel Ogun',
		role: 'Church Administrator, Alimosho',
		initials: 'EO',
		text: 'They roofed our entire church hall — over 400 square metres — on schedule and within budget. Their team worked with discipline and respect for the property. Outstanding work.',
		color: '#d4580a',
	},
	{
		name: 'Engr. Biodun Salami',
		role: 'Building Contractor, Lagos',
		initials: 'BS',
		text: "As a contractor, I've used many roofing teams. Imran Foundation is the only subcontractor I trust for stone-coated steel. Precise, reliable, and they stand behind their work.",
		color: '#1e3a5f',
	},
];

function Stars() {
	return (
		<div className="flex gap-0.5 mb-4">
			{[...Array(5)].map((_, i) => (
				<svg key={i} className="w-4 h-4 fill-amber-400" viewBox="0 0 20 20">
					<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
				</svg>
			))}
		</div>
	);
}

export default function Testimonials() {
	const { ref, inView } = useInView();

	return (
		<section className="py-24 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div
					ref={ref}
					className={`text-center max-w-2xl mx-auto mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
				>
					<span className="inline-block text-[#d4580a] text-xs font-black uppercase tracking-[4px] mb-4">
						Client Reviews
					</span>
					<h2
						className="text-4xl sm:text-5xl font-black text-[#0f1f35] mb-4 leading-tight"
						style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
					>
						What Lagos Says
						<br />
						<span className="text-[#d4580a]">About Our Work.</span>
					</h2>
					<p className="text-gray-500 text-lg">
						A 5.0-star Google rating doesn't happen by accident. Here's what our
						clients say.
					</p>
				</div>

				{/* Review grid */}
				<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
					{REVIEWS.map(({ name, role, initials, text, color }, i) => (
						<div
							key={name}
							className={`flex flex-col p-6 rounded-2xl border border-gray-100 bg-[#f5f4f2] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
								inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
							}`}
							style={{ transitionDelay: `${i * 100}ms` }}
						>
							<Stars />
							<p className="text-gray-700 text-sm leading-relaxed flex-1 mb-6">
								"{text}"
							</p>
							<div className="flex items-center gap-3 pt-4 border-t border-gray-200">
								<div
									className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-xs shrink-0"
									style={{ backgroundColor: color }}
								>
									{initials}
								</div>
								<div>
									<p className="font-black text-[#0f1f35] text-sm">{name}</p>
									<p className="text-gray-400 text-xs">{role}</p>
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Google rating bar */}
				<div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 p-6 bg-[#f5f4f2] rounded-2xl border border-gray-100 max-w-xl mx-auto">
					<div className="text-center">
						<p
							className="text-5xl font-black text-[#0f1f35]"
							style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
						>
							5.0
						</p>
						<div className="flex gap-0.5 justify-center mt-1">
							{[...Array(5)].map((_, i) => (
								<svg
									key={i}
									className="w-4 h-4 fill-amber-400"
									viewBox="0 0 20 20"
								>
									<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
								</svg>
							))}
						</div>
						<p className="text-gray-400 text-xs mt-1">Google Verified</p>
					</div>
					<div className="w-px h-12 bg-gray-200 hidden sm:block" />
					<div className="text-center sm:text-left">
						<p className="text-[#0f1f35] font-black text-base mb-1">
							Imran Foundation
						</p>
						<p className="text-gray-500 text-sm mb-3">
							Roofing Contractor · Ayobo, Lagos
						</p>
						<a
							href="https://maps.google.com"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 text-[#d4580a] hover:text-[#bf4f09] text-sm font-black transition-colors"
						>
							Rate us on Google
							<svg
								className="w-3.5 h-3.5"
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
				</div>
			</div>
		</section>
	);
}
