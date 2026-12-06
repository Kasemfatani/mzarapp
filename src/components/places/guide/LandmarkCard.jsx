import Image from "next/image";
import { Headphones, Compass } from "lucide-react";
import CategoryIcon from "./CategoryIcon";
import { categoryLabel, cityName, g } from "@/lib/placesGuideI18n";
import { placePath } from "@/lib/places";
import s from "./guide.module.css";

/**
 * Landmark card: the whole card is one real link (crawlable), 4:3 image, category icon,
 * city · category, two-line description, and badges only when the data supports them.
 */
export default function LandmarkCard({ place, lang, priority = false, hidden = false, position }) {
	const cat = place.categories?.[0];
	return (
		<li className={s.cardItem} hidden={hidden || undefined} data-landmark-id={place.id}>
			<a className={s.card} href={placePath(place.slug, lang)} data-position={position} data-landmark={place.slug}>
				<span className={s.cardMedia}>
					{place.image ? (
						<Image src={place.image} alt={place.name} fill sizes="(min-width: 1200px) 300px, (min-width: 700px) 33vw, 50vw" style={{ objectFit: "cover" }} priority={priority} loading={priority ? undefined : "lazy"} />
					) : (
						<span className={s.cardPlaceholder}>
							<CategoryIcon category={cat} size={40} />
						</span>
					)}
					<span className={s.cardIcon} title={categoryLabel(cat, lang)}>
						<CategoryIcon category={cat} size={18} />
					</span>
				</span>
				<span className={s.cardBody}>
					<span className={s.cardTitle}>{place.name}</span>
					<span className={s.cardMeta}>
						{cityName(place.city_id, lang)}
						{cat ? ` · ${categoryLabel(cat, lang)}` : ""}
					</span>
					{place.short_description ? <span className={s.cardDesc}>{place.short_description}</span> : null}
					<span className={s.badges}>
						{place.experience_ids?.length ? (
							<span className={s.badge}>
								<Compass aria-hidden="true" /> {g("inExp", lang)}
							</span>
						) : null}
						{place.has_audio ? (
							<span className={s.badge}>
								<Headphones aria-hidden="true" /> {g("audioApp", lang)}
							</span>
						) : null}
					</span>
					<span className={s.cardLink}>{g("discover", lang)}</span>
				</span>
			</a>
		</li>
	);
}
