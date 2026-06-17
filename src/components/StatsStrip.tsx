import { useInView } from '../hooks/useInView';
import { useCounter } from '../hooks/useCounter';

const STATS = [
	{
		target: 500,
		suffix: '+',
		label: 'Roofs Completed',
		desc: 'Across Lagos State',
	},
	{
		target: 15,
		suffix: '+',
		label: 'Years Experience',
		desc: 'In roofing & construction',
	},
	{
		target: 100,
		suffix: '%',
		label: 'Satisfaction Rate',
		desc: 'Verified by clients',
	},
	{
		target: 50,
		suffix: '+',
		label: 'Lagos Communities',
		desc: 'Served in Alimosho & beyond',
	},
];

function StatItem({
	target,
	suffix,
	label,
	desc,
	start,
}: (typeof STATS)[0] & { start: boolean }) {
	const count = useCounter(target, 1600, start);
	return (
		<div className="text-center px-4 py-8 border-b border-r border-white/10 last:border-r-0 nth-[2n]:border-r-0 md:nth-[2n]:border-r md:nth-[4n]:border-r-0">
			<p
				className="font-black text-5xl sm:text-6xl text-white mb-1 tabular-nums"
				style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
			>
				{count}
				{suffix}
			</p>
			<p className="text-[#d4580a] font-black text-sm uppercase tracking-widest mb-1">
				{label}
			</p>
			<p className="text-white/40 text-xs">{desc}</p>
		</div>
	);
}

export default function StatsStrip() {
	const { ref, inView } = useInView(0.2);

	return (
		<div ref={ref} className="bg-[#0f1f35]">
			<div className="max-w-7xl mx-auto">
				<div className="grid grid-cols-2 md:grid-cols-4 divide-x-0 border border-white/10">
					{STATS.map((stat) => (
						<StatItem key={stat.label} {...stat} start={inView} />
					))}
				</div>
			</div>
		</div>
	);
}
