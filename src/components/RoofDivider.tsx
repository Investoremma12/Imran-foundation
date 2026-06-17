interface RoofDividerProps {
	fromColor?: string;
	toColor?: string;
	flip?: boolean;
}

export default function RoofDivider({
	fromColor = '#0f1f35',
	toColor = '#f5f4f2',
	flip = false,
}: RoofDividerProps) {
	return (
		<div
			className="w-full overflow-hidden leading-0 block"
			style={{
				transform: flip ? 'scaleY(-1)' : 'none',
				backgroundColor: fromColor,
			}}
		>
			<svg
				viewBox="0 0 1440 60"
				preserveAspectRatio="none"
				className="w-full block"
				style={{ height: '60px', display: 'block' }}
			>
				{/* Ridge-line roof shape */}
				<polygon points="0,60 720,0 1440,60" fill={toColor} />
			</svg>
		</div>
	);
}
