import { useInView } from '../hooks/useInView';

const TRUST_ITEMS = [
	{
		icon: '🏅',
		title: 'Licensed & Insured',
		desc: 'Fully registered roofing contractor operating legally across Lagos State.',
	},
	{
		icon: '🔧',
		title: 'Expert Craftsmen',
		desc: 'Experienced roofers who take pride in clean, lasting work — every single time.',
	},
	{
		icon: '📞',
		title: 'Always Reachable',
		desc: 'We pick up. We show up. Emergency repairs available — call 0810 648 7315.',
	},
	{
		icon: '📍',
		title: 'Lagos-Based',
		desc: 'Located in Ayobo, Alimosho — we know Lagos weather and build accordingly.',
	},
];

export default function About() {
	const { ref, inView } = useInView();
	const { ref: ref2, inView: inView2 } = useInView();

	return (
		<section id="about" className="py-24 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Main two-column layout */}
				<div
					ref={ref}
					className={`grid lg:grid-cols-2 gap-16 items-center mb-24 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
				>
					{/* Left — image with overlaid badge */}
					<div className="relative">
						<div className="aspect-4/3 rounded-2xl overflow-hidden bg-[#0f1f35]">
							<img
								src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80"
								alt="Roofing work in progress"
								className="w-full h-full object-cover opacity-90"
							/>
							<div className="absolute inset-0 bg-linear-to-tr from-[#0f1f35]/60 via-transparent to-transparent" />
						</div>

						{/* Floating rating card */}
						<div className="absolute -bottom-6 -right-4 sm:-right-8 bg-white rounded-2xl shadow-2xl shadow-gray-200 p-5 border border-gray-100">
							<div className="flex items-center gap-3 mb-1">
								<div className="flex gap-0.5">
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
								<span className="font-black text-[#0f1f35] text-lg">5.0</span>
							</div>
							<p className="text-xs text-gray-400 font-medium">
								Google Verified Rating
							</p>
						</div>

						{/* Experience badge */}
						<div className="absolute -top-4 -left-4 sm:-left-6 bg-[#d4580a] text-white rounded-2xl shadow-xl p-4 text-center">
							<p className="font-black text-2xl leading-none">15+</p>
							<p className="text-xs opacity-80 mt-0.5 font-medium">
								Years Active
							</p>
						</div>
					</div>

					{/* Right — story text */}
					<div>
						<span className="inline-block text-[#d4580a] text-xs font-black uppercase tracking-[4px] mb-5">
							Our Story
						</span>
						<h2
							className="text-4xl sm:text-5xl font-black text-[#0f1f35] leading-tight mb-6"
							style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
						>
							Born in Ayobo.
							<br />
							<span className="text-[#d4580a]">Building Lagos.</span>
						</h2>
						<p className="text-gray-600 leading-relaxed mb-5 text-base">
							Imran Foundation began as a small roofing outfit in Ayobo,
							Alimosho — one of Lagos's most densely built communities. Over the
							years, we grew a reputation for doing honest work: showing up,
							using quality materials, and standing behind every job.
						</p>
						<p className="text-gray-500 leading-relaxed mb-8 text-base">
							Today we serve homeowners, landlords, churches, schools, and
							businesses across Lagos State. But we haven't forgotten where we
							started — and we still treat every roof like it's our own family
							living underneath it.
						</p>
						<p className="text-gray-500 leading-relaxed mb-8 text-base">
							Beyond roofing, the Imran Foundation gives back through annual
							bursary and scholarship awards for indigenous students of Akesan
							Town, Alimosho LGA — investing in the next generation of Lagos.
						</p>

						{/* Quick facts */}
						<div className="grid grid-cols-2 gap-3">
							{[
								{
									label: 'Location',
									val: 'Olorunjubelo Compound, Nosiru Baruwa Cl, Ayobo',
								},
								{ label: 'Phone', val: '0810 648 7315' },
								{ label: 'Services', val: 'Install, Inspect & Repair' },
								{ label: 'Coverage', val: 'All of Lagos State' },
							].map(({ label, val }) => (
								<div key={label} className="bg-[#f5f4f2] rounded-xl p-4">
									<p className="text-[#d4580a] text-[10px] font-black uppercase tracking-widest mb-1">
										{label}
									</p>
									<p className="text-[#0f1f35] text-sm font-bold leading-snug">
										{val}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Trust signals grid */}
				<div
					ref={ref2}
					className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-5 transition-all duration-700 ${inView2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
				>
					{TRUST_ITEMS.map(({ icon, title, desc }, i) => (
						<div
							key={title}
							className="flex flex-col gap-3 p-6 bg-[#f5f4f2] rounded-2xl hover:bg-[#0f1f35] group transition-all duration-300 hover:-translate-y-1"
							style={{ transitionDelay: `${i * 80}ms` }}
						>
							<span className="text-2xl">{icon}</span>
							<p className="font-black text-[#0f1f35] group-hover:text-white text-base transition-colors">
								{title}
							</p>
							<p className="text-gray-500 group-hover:text-white/60 text-sm leading-relaxed transition-colors">
								{desc}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
