import { Tent, Mountain, Droplets, Landmark, Castle, Flower2, ScrollText, Route, Waves, Coffee, Milestone } from "lucide-react";

// Same line style as lucide (24px grid, 2px stroke) so custom and library icons match.
const base = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };

function MosqueIcon(props) {
	return (
		<svg {...base} {...props}>
			<path d="M7 21v-6a5 5 0 0 1 10 0v6" />
			<path d="M12 6.5c-1.2 1.1-2 2.2-2 3.2a2 2 0 0 0 4 0c0-1-.8-2.1-2-3.2Z" />
			<path d="M12 4v2.5" />
			<path d="M3 21V10l1.5-2L6 10v11" />
			<path d="M18 21V10l1.5-2L21 10v11" />
			<path d="M2 21h20" />
			<path d="M10.5 21v-3a1.5 1.5 0 0 1 3 0v3" />
		</svg>
	);
}

function KaabaIcon(props) {
	return (
		<svg {...base} {...props}>
			<path d="M4 8.5 12 5l8 3.5v8L12 20l-8-3.5Z" />
			<path d="M4 8.5 12 12l8-3.5" />
			<path d="M12 12v8" />
			<path d="M4 11l8 3.5 8-3.5" />
		</svg>
	);
}

const ICONS = {
	mosque: MosqueIcon,
	haram: KaabaIcon,
	holy_sites: Tent,
	sira: ScrollText,
	mountain: Mountain,
	well: Droplets,
	museum: Landmark,
	palace: Castle,
	cemetery: Flower2,
	district: Route,
	nature: Waves,
	hospitality: Coffee,
	historic_site: Milestone,
};

/** One icon per landmark category; decorative (the category name is always written next to it). */
export default function CategoryIcon({ category, size = 20, className }) {
	const Icon = ICONS[category] || Milestone;
	return <Icon width={size} height={size} className={className} aria-hidden="true" focusable="false" />;
}
