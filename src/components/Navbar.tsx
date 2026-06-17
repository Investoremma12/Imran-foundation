import { useState, useEffect } from 'react';

const NAV_LINKS = [
	{ label: 'Home', id: 'home' },
	{ label: 'Services', id: 'services' },
	{ label: 'About', id: 'about' },
	{ label: 'Projects', id: 'projects' },
	{ label: 'Foundation', id: 'foundation' },
	{ label: 'Contact', id: 'contact' },
];

export default function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const fn = () => setScrolled(window.scrollY > 50);
		window.addEventListener('scroll', fn);
		return () => window.removeEventListener('scroll', fn);
	}, []);

	const scrollTo = (id: string) => {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
		setOpen(false);
	};

	return (
		<header
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
				scrolled
					? 'bg-[#0f1f35]/97 backdrop-blur-md shadow-lg shadow-black/20'
					: 'bg-transparent'
			}`}
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16 lg:h-20">
					{/* Logo */}
					<button
						onClick={() => scrollTo('home')}
						className="flex items-center gap-3 group"
					>
						<div className="relative w-10 h-10 shrink-0">
							{/* Roof-shaped logo mark */}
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
						<div className="text-left">
							<p className="text-white font-black text-sm leading-none tracking-wide uppercase">
								Imran Foundation
							</p>
							<p className="text-[#d4580a] text-[10px] font-bold tracking-widest uppercase leading-none mt-0.5">
								Roofing & Construction
							</p>
						</div>
					</button>

					{/* Desktop nav */}
					<nav className="hidden lg:flex items-center gap-7">
						{NAV_LINKS.map(({ label, id }) => (
							<button
								key={id}
								onClick={() => scrollTo(id)}
								className="relative text-white/80 hover:text-white text-sm font-semibold tracking-wide transition-colors duration-200 group"
							>
								{label}
								<span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#d4580a] rounded-full transition-all duration-300 group-hover:w-full" />
							</button>
						))}
					</nav>

					{/* CTA */}
					<a
						href="tel:08106487315"
						className="hidden lg:inline-flex items-center gap-2 bg-[#d4580a] hover:bg-[#bf4f09] text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-[#d4580a]/30 hover:-translate-y-0.5"
					>
						<PhoneIcon className="w-4 h-4" />
						0810 648 7315
					</a>

					{/* Hamburger */}
					<button
						onClick={() => setOpen(!open)}
						className="lg:hidden text-white p-2"
						aria-label="Toggle navigation"
					>
						<div className="w-5 flex flex-col gap-1.5">
							<span
								className={`block h-0.5 bg-current rounded transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`}
							/>
							<span
								className={`block h-0.5 bg-current rounded transition-all duration-300 ${open ? 'opacity-0' : ''}`}
							/>
							<span
								className={`block h-0.5 bg-current rounded transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`}
							/>
						</div>
					</button>
				</div>
			</div>

			{/* Mobile menu */}
			<div
				className={`lg:hidden overflow-hidden transition-all duration-300 bg-[#0f1f35]/98 backdrop-blur-md border-t border-white/10 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
			>
				<div className="px-4 py-4 flex flex-col gap-1">
					{NAV_LINKS.map(({ label, id }) => (
						<button
							key={id}
							onClick={() => scrollTo(id)}
							className="text-left text-white/80 hover:text-white hover:bg-white/10 font-semibold text-sm px-4 py-3 rounded-lg transition-all duration-200"
						>
							{label}
						</button>
					))}
					<a
						href="tel:08106487315"
						className="mt-2 flex items-center justify-center gap-2 bg-[#d4580a] text-white font-bold text-sm py-3 rounded-lg"
					>
						<PhoneIcon className="w-4 h-4" /> Call Now
					</a>
				</div>
			</div>
		</header>
	);
}

function PhoneIcon({ className }: { className?: string }) {
	return (
		<svg
			className={className}
			fill="none"
			viewBox="0 0 24 24"
			stroke="currentColor"
			strokeWidth={2}
		>
			<path
				strokeLinecap="round"
				strokeLinejoin="round"
				d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z"
			/>
		</svg>
	);
}
