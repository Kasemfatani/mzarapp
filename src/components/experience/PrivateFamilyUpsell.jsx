import { pick as mzPick } from "@/i18n/locales";
import { experiencePath } from "@/lib/experiences";
import { ZIYARAT_LOCALES } from "@/components/landing/ziyaratContent";

// Under the bus booking box: for families who would rather have the car to themselves.
// Goes to the ziyarat landing page (private car vs bus, with booking) where it exists, else the holy-sites route.
export default function PrivateFamilyUpsell({ lang = "ar" }) {
	const href = ZIYARAT_LOCALES.includes(lang) ? `/${lang}/makkah-ziyarat-tour#choose` : experiencePath(45, lang);
	return (
		<aside className="mz-private-upsell" aria-label={mzPick(lang, { ar: "جولة خاصة لعائلتك", en: "A private tour for your family", fr: "Une visite privée pour votre famille", tr: "Ailenize özel tur", ur: "آپ کے خاندان کے لیے نجی دورہ", ms: "Lawatan persendirian untuk keluarga anda", ru: "Частный тур для вашей семьи" })}>
			<p className="t">{mzPick(lang, { ar: "تريدون الجولة لعائلتكم وحدها؟", en: "Want the tour for your family only?", fr: "Vous voulez la visite pour votre famille seule ?", tr: "Turu yalnızca aileniz için mi istiyorsunuz?", ur: "کیا آپ یہ دورہ صرف اپنے خاندان کے لیے چاہتے ہیں؟", ms: "Mahu lawatan untuk keluarga anda sahaja?", ru: "Хотите тур только для своей семьи?" })}</p>
			<p>{mzPick(lang, { ar: "سيارة خاصة تستقبلكم من فندقكم، في الوقت الذي تختارونه، بسعر للسيارة كاملة حتى 4 أشخاص.", en: "A private car picks you up from your hotel, at the time you choose, priced for the whole car of up to 4.", fr: "Une voiture privée vous prend à votre hôtel, à l'heure de votre choix, au prix de la voiture entière jusqu'à 4 personnes.", tr: "Özel araç sizi otelinizden, seçtiğiniz saatte alır; fiyat 4 kişiye kadar aracın tamamı içindir.", ur: "پرائیویٹ کار آپ کو آپ کے ہوٹل سے، آپ کے چنے ہوئے وقت پر لیتی ہے؛ قیمت 4 افراد تک پوری کار کی ہے۔", ms: "Kereta persendirian mengambil anda dari hotel, pada waktu pilihan anda, dengan harga seluruh kereta hingga 4 orang.", ru: "Частная машина заберёт вас от отеля в выбранное время; цена за всю машину до 4 человек." })}</p>
			<a href={href} data-cta="bus-private-upsell" data-service-id="45">{mzPick(lang, { ar: "شاهد الجولات الخاصة ←", en: "See private tours →", fr: "Voir les visites privées →", tr: "Özel turları görün →", ur: "نجی دورے دیکھیں ←", ms: "Lihat lawatan persendirian →", ru: "Частные туры →" })}</a>
			<style>{`.mz-private-upsell{margin-top:14px;padding:14px 16px;border-radius:14px;background:#f3f7f4;border:1px solid #d9e6dd;line-height:1.6;font-size:14px}.mz-private-upsell .t{font-weight:700;color:#3D6753;margin:0 0 4px}.mz-private-upsell p{margin:0 0 8px}.mz-private-upsell a{font-weight:600;color:#3D6753;text-decoration:underline;text-underline-offset:3px}`}</style>
		</aside>
	);
}
