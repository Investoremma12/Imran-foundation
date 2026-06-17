const FOOTER_LINKS: Record<
	string,
	{ label: string; id?: string; href?: string }[]
> = {
	Services: [
		{ label: 'Roof Installation', id: 'services' },
		{ label: 'Roof Inspection', id: 'services' },
		{ label: 'Roof Repair', id: 'services' },
		{ label: 'Emergency Repairs', href: 'tel:08106487315' },
	],
	Company: [
		{ label: 'About Us', id: 'about' },
		{ label: 'Our Projects', id: 'projects' },
		{ label: 'The Foundation', id: 'foundation' },
		{ label: 'Client Reviews', id: 'contact' },
	],
	Contact: [
		{ label: '0810 648 7315', href: 'tel:08106487315' },
		{ label: 'WhatsApp Us', href: 'https://wa.me/2348106487315' },
		{
			label: 'Get Directions',
			href: 'https://maps.google.com/?q=Olorunjubelo+compound+Nosiru+Baruwa+Cl+Ayobo+Lagos',
		},
		{ label: 'imranroofing.com.ng', href: 'https://imranroofing.com.ng' },
	],
};

export default function Footer() {
	const scrollTo = (id: string) =>
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

	return (
		<footer className="bg-[#070f1c] text-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
				<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
					{/* Brand */}
					<div>
						<div className="flex items-center gap-3 mb-5">
							<div className="w-10 h-10 shrink-0">
								<svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
									<rect width="40" height="40" rx="8" fill="#d4580a" />
									<polygon
										points="4,28 20,10 36,28"
										fill="white"
										opacity="0.95"
									/>
									<rect
										x="10"
										y="28"
										width="20"
										height="8"
										rx="1"
										fill="white"
										opacity="0.7"
									/>
									<rect
										x="16"
										y="26"
										width="8"
										height="10"
										rx="1"
										fill="#d4580a"
									/>
								</svg>
							</div>
							<div>
								<p className="font-black text-sm leading-none tracking-wide uppercase">
									Imran Foundation
								</p>
								<p className="text-[#d4580a] text-[10px] font-bold tracking-widest uppercase mt-0.5">
									Roofing & Construction
								</p>
							</div>
						</div>
						<p className="text-white/40 text-sm leading-relaxed mb-5">
							Lagos' trusted roofing contractor — installation, inspection and
							repair. Based in Ayobo, Alimosho.
						</p>
						{/* Social */}
						<div className="flex gap-2">
							{[
								{
									href: 'https://www.facebook.com/niileaworimedia',
									label: 'Facebook',
									icon: (
										<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
									),
								},
								{
									href: 'https://wa.me/2348106487315',
									label: 'WhatsApp',
									icon: (
										<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.505 5.843L0 24l6.337-1.478A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
									),
								},
							].map(({ href, label, icon }) => (
								<a
									key={label}
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={label}
									className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#d4580a] text-white/50 hover:text-white flex items-center justify-center transition-all duration-200"
								>
									<svg
										className="w-4 h-4"
										fill="currentColor"
										viewBox="0 0 24 24"
									>
										{icon}
									</svg>
								</a>
							))}
						</div>
					</div>

					{/* Link columns */}
					{Object.entries(FOOTER_LINKS).map(([section, links]) => (
						<div key={section}>
							<h4 className="text-white/30 text-[10px] font-black uppercase tracking-[3px] mb-5">
								{section}
							</h4>
							<ul className="flex flex-col gap-3">
								{links.map(({ label, id, href }) => (
									<li key={label}>
										{id ? (
											<button
												onClick={() => scrollTo(id)}
												className="text-white/50 hover:text-[#d4580a] text-sm transition-colors text-left"
											>
												{label}
											</button>
										) : (
											<a
												href={href}
												target={href?.startsWith('http') ? '_blank' : undefined}
												rel="noopener noreferrer"
												className="text-white/50 hover:text-[#d4580a] text-sm transition-colors"
											>
												{label}
											</a>
										)}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				{/* Bottom */}
				<div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
					<p className="text-white/20 text-xs">
						© {new Date().getFullYear()} Imran Foundation. All rights reserved.
						| Roofing Contractor, Lagos, Nigeria.
					</p>
					<p className="text-white/20 text-xs">
						Ayobo · Alimosho · Akesan · Lagos State
					</p>
				</div>
			</div>
		</footer>
	);
}
