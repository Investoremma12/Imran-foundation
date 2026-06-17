import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const PROJECTS = [
	{
		title: 'Residential Duplex — Ayobo',
		type: 'Full Installation',
		material: 'Stone-coated Steel',
		img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
		span: 'md:col-span-2 md:row-span-2',
	},
	{
		title: 'Church Hall — Alimosho',
		type: 'Roof Repair',
		material: 'Long-span Aluminium',
		img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
		span: '',
	},
	{
		title: 'School Block — Akesan',
		type: 'New Installation',
		material: 'Zinc Roofing',
		img: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80',
		span: '',
	},
	{
		title: 'Warehouse — Agbado',
		type: 'Full Re-roofing',
		material: 'Industrial Galvanised',
		img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=700&q=80',
		span: 'md:col-span-2',
	},
	{
		title: 'Bungalow — Ipaja',
		type: 'Inspection + Repair',
		material: 'Stone-coated Steel',
		img: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80',
		span: '',
	},
];

export default function Projects() {
	const { ref, inView } = useInView();
	const [lightbox, setLightbox] = useState<string | null>(null);

	return (
		<section id="projects" className="py-24 bg-[#f5f4f2]">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div
					ref={ref}
					className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
				>
					<div>
						<span className="inline-block text-[#d4580a] text-xs font-black uppercase tracking-[4px] mb-4">
							Our Work
						</span>
						<h2
							className="text-4xl sm:text-5xl font-black text-[#0f1f35] leading-tight"
							style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
						>
							Projects We're
							<br />
							<span className="text-[#d4580a]">Proud Of.</span>
						</h2>
					</div>
					<p className="text-gray-500 text-base max-w-sm leading-relaxed">
						From single-family homes to large commercial halls — every project
						gets the same level of dedication and craftsmanship.
					</p>
				</div>

				{/* Bento grid */}
				<div className="grid md:grid-cols-4 auto-rows-[220px] gap-4">
					{PROJECTS.map(({ title, type, material, img, span }, i) => (
						<div
							key={title}
							onClick={() => setLightbox(img)}
							className={`relative group cursor-zoom-in rounded-2xl overflow-hidden bg-gray-200 ${span} ${
								inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
							} transition-all duration-500`}
							style={{ transitionDelay: `${i * 100}ms` }}
						>
							<img
								src={img}
								alt={title}
								className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
							/>
							{/* Hover overlay */}
							<div className="absolute inset-0 bg-linear-to-t from-[#0f1f35]/90 via-[#0f1f35]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5">
								<span className="inline-block bg-[#d4580a] text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded mb-2 w-fit">
									{type}
								</span>
								<p className="text-white font-black text-base leading-tight">
									{title}
								</p>
								<p className="text-white/60 text-xs mt-0.5">{material}</p>
							</div>
							{/* Always-visible bottom gradient on mobile */}
							<div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/70 to-transparent sm:hidden">
								<p className="text-white font-bold text-sm">{title}</p>
							</div>
						</div>
					))}
				</div>

				{/* CTA */}
				<div className="mt-10 text-center">
					<p className="text-gray-400 text-sm mb-4">
						Want results like these for your property?
					</p>
					<a
						href="tel:08106487315"
						className="inline-flex items-center gap-2 bg-[#d4580a] hover:bg-[#bf4f09] text-white font-black px-8 py-4 rounded-lg text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#d4580a]/20"
					>
						Book a Free Site Visit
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
								d="M17 8l4 4m0 0l-4 4m4-4H3"
							/>
						</svg>
					</a>
				</div>
			</div>

			{/* Lightbox */}
			{lightbox && (
				<div
					className="fixed inset-0 bg-black/92 z-50 flex items-center justify-center p-4"
					onClick={() => setLightbox(null)}
				>
					<button
						onClick={() => setLightbox(null)}
						className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
					>
						<svg
							className="w-5 h-5"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							strokeWidth={2}
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					</button>
					<img
						src={lightbox}
						alt="Project"
						className="max-w-full max-h-[90vh] rounded-2xl object-contain"
						onClick={(e) => e.stopPropagation()}
					/>
				</div>
			)}
		</section>
	);
}
