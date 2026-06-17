import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const INFO = [
	{
		label: 'Visit Us',
		value:
			'Olorunjubelo Compound, Nosiru Baruwa Close, Ayobo, Alimosho 100278, Lagos',
		href: 'https://maps.google.com/?q=Olorunjubelo+compound+Nosiru+Baruwa+Cl+Ayobo+Lagos',
		icon: (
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
					d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
				/>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
				/>
			</svg>
		),
	},
	{
		label: 'Call Us',
		value: '0810 648 7315',
		href: 'tel:08106487315',
		icon: (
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
					d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z"
				/>
			</svg>
		),
	},
	{
		label: 'Services',
		value: 'Roof Inspection · Installation · Repair',
		href: null,
		icon: (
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
					d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
				/>
			</svg>
		),
	},
	{
		label: 'Coverage',
		value: 'All of Lagos State — Emergency call-outs available',
		href: null,
		icon: (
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
					d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
				/>
			</svg>
		),
	},
];

type FormData = {
	name: string;
	phone: string;
	service: string;
	message: string;
};
const DEFAULT_FORM: FormData = {
	name: '',
	phone: '',
	service: '',
	message: '',
};

export default function Contact() {
	const { ref, inView } = useInView();
	const [form, setForm] = useState<FormData>(DEFAULT_FORM);
	const [sent, setSent] = useState(false);
	const [loading, setLoading] = useState(false);

	const handleChange = (
		e: React.ChangeEvent<
			HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
		>,
	) => {
		setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
			setSent(true);
			setForm(DEFAULT_FORM);
			setTimeout(() => setSent(false), 6000);
		}, 1200);
	};

	const inputClass =
		'w-full bg-white border border-gray-200 focus:border-[#d4580a] focus:ring-2 focus:ring-[#d4580a]/10 text-gray-900 placeholder-gray-400 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200';

	return (
		<section id="contact" className="py-24 bg-[#0f1f35]">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div
					ref={ref}
					className={`text-center max-w-xl mx-auto mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
				>
					<span className="inline-block text-[#d4580a] text-xs font-black uppercase tracking-[4px] mb-4">
						Get In Touch
					</span>
					<h2
						className="text-4xl sm:text-5xl font-black text-white leading-tight mb-4"
						style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
					>
						Ready for a
						<span className="text-[#d4580a] block">Better Roof?</span>
					</h2>
					<p className="text-white/50 text-lg">
						Call us, send a message, or walk into our Ayobo office. We'll assess
						your roof and give you an honest, no-pressure quote.
					</p>
				</div>

				<div className="grid lg:grid-cols-2 gap-10">
					{/* Left — info + WhatsApp */}
					<div className="flex flex-col gap-4">
						{INFO.map(({ label, value, href, icon }) => (
							<div
								key={label}
								className="flex items-start gap-4 p-5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#d4580a]/40 rounded-2xl transition-all duration-200 group"
							>
								<div className="w-10 h-10 rounded-xl bg-[#d4580a]/10 text-[#d4580a] flex items-center justify-center shrink-0 group-hover:bg-[#d4580a] group-hover:text-white transition-colors duration-200">
									{icon}
								</div>
								<div>
									<p className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">
										{label}
									</p>
									{href ? (
										<a
											href={href}
											target={href.startsWith('http') ? '_blank' : undefined}
											rel="noopener noreferrer"
											className="text-white font-semibold text-sm hover:text-[#d4580a] transition-colors leading-snug"
										>
											{value}
										</a>
									) : (
										<p className="text-white font-semibold text-sm leading-snug">
											{value}
										</p>
									)}
								</div>
							</div>
						))}

						{/* WhatsApp */}
						<a
							href="https://wa.me/2348106487315"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white font-black py-4 rounded-2xl transition-all duration-200 shadow-lg shadow-green-500/20 hover:-translate-y-0.5 mt-2"
						>
							<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
								<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.505 5.843L0 24l6.337-1.478A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
							</svg>
							Chat on WhatsApp
						</a>
					</div>

					{/* Right — form */}
					<div className="bg-white rounded-3xl p-8 shadow-2xl">
						<h3 className="text-xl font-black text-[#0f1f35] mb-2">
							Request a Free Quote
						</h3>
						<p className="text-gray-400 text-sm mb-6">
							We'll get back to you within 2 hours.
						</p>

						{sent ? (
							<div className="flex flex-col items-center justify-center gap-4 py-14 text-center">
								<div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
									<svg
										className="w-8 h-8 text-green-500"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
										strokeWidth={2.5}
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											d="M5 13l4 4L19 7"
										/>
									</svg>
								</div>
								<div>
									<p className="font-black text-[#0f1f35] text-lg">
										Request Received!
									</p>
									<p className="text-gray-400 text-sm mt-1">
										We'll call you back shortly.
									</p>
								</div>
							</div>
						) : (
							<form onSubmit={handleSubmit} className="flex flex-col gap-4">
								<div className="grid sm:grid-cols-2 gap-4">
									<div>
										<label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5">
											Full Name
										</label>
										<input
											name="name"
											type="text"
											required
											value={form.name}
											onChange={handleChange}
											placeholder="e.g. Alhaji Musa"
											className={inputClass}
										/>
									</div>
									<div>
										<label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5">
											Phone Number
										</label>
										<input
											name="phone"
											type="tel"
											required
											value={form.phone}
											onChange={handleChange}
											placeholder="e.g. 0801 234 5678"
											className={inputClass}
										/>
									</div>
								</div>

								<div>
									<label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5">
										Service Needed
									</label>
									<select
										name="service"
										required
										value={form.service}
										onChange={handleChange}
										className={inputClass}
									>
										<option value="">Select a service...</option>
										<option>Roof Installation</option>
										<option>Roof Inspection</option>
										<option>Roof Repair</option>
										<option>Emergency Repair</option>
										<option>Not Sure — Need Advice</option>
									</select>
								</div>

								<div>
									<label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5">
										Tell Us More
									</label>
									<textarea
										name="message"
										required
										rows={4}
										value={form.message}
										onChange={handleChange}
										placeholder="Describe your property, roofing material, location, and the issue..."
										className={`${inputClass} resize-none`}
									/>
								</div>

								<button
									type="submit"
									disabled={loading}
									className="flex items-center justify-center gap-2 bg-[#d4580a] hover:bg-[#bf4f09] disabled:opacity-70 text-white font-black py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#d4580a]/20"
								>
									{loading ? (
										<>
											<svg
												className="w-4 h-4 animate-spin"
												fill="none"
												viewBox="0 0 24 24"
											>
												<circle
													className="opacity-25"
													cx="12"
													cy="12"
													r="10"
													stroke="currentColor"
													strokeWidth="4"
												/>
												<path
													className="opacity-75"
													fill="currentColor"
													d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
												/>
											</svg>
											Sending...
										</>
									) : (
										<>
											Send My Request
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
										</>
									)}
								</button>

								<p className="text-center text-xs text-gray-400">
									Or call directly:{' '}
									<a
										href="tel:08106487315"
										className="text-[#d4580a] font-black hover:underline"
									>
										0810 648 7315
									</a>
								</p>
							</form>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
