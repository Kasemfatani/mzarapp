import { pick as mzPick } from "@/i18n/locales";
export const DEFAULT_WHATSAPP_NUMBER = "966580121025";

/**
 * Generates a WhatsApp booking URL with a localized, prefilled message.
 *
 * @param {Object} params
 * @param {number|string} [params.id] - Package / Tour / Path ID (e.g. 88 for Haram, 87 for Madinah)
 * @param {string} [params.name] - Path / Tour / Package Name
 * @param {number|string} [params.type] - Type of trip (1=path, 2=experience, 3=tour)
 * @param {string} [params.lang='ar'] - Language ('ar' or 'en')
 * @param {string} [params.phone] - Custom WhatsApp phone number
 * @returns {string} WhatsApp URL
 */
export function getBookingWhatsAppUrl({
  id,
  name = "",
  type,
  lang = "ar",
  phone = DEFAULT_WHATSAPP_NUMBER,
}) {
  const isAr = lang === "ar";
  const numId = Number(id);
  const cleanName = typeof name === "string" ? name.trim() : "";

  let message = "";

  if (numId === 88) {
    // 1. Book Haram (Al-Haram Grand Mosque Tour)
    message = mzPick(lang, { ar: "السلام عليكم، أرغب بحجز جولة المسجد الحرام الإثرائية", en: "Hello, I would like to book the Grand Mosque Tour", fr: "Bonjour, je souhaite réserver la visite de la Grande Mosquée", tr: "Merhaba, Mescid-i Haram turunu rezerve etmek istiyorum", ur: "السلام علیکم، میں مسجد الحرام کا دورہ بُک کرنا چاہتا ہوں", ms: "Assalamualaikum, saya ingin menempah Lawatan Masjidil Haram", ru: "Здравствуйте, хочу забронировать экскурсию по Заповедной мечети" });
  } else if (numId === 87) {
    // 2. Book Madinah (Al-Masjid An-Nabawi Tour)
    message = mzPick(lang, { ar: "السلام عليكم، أرغب بحجز جولة المسجد النبوي الإثرائية", en: "Hello, I would like to book the Prophet's Mosque Tour", fr: "Bonjour, je souhaite réserver la visite de la Mosquée du Prophète", tr: "Merhaba, Mescid-i Nebevî turunu rezerve etmek istiyorum", ur: "السلام علیکم، میں مسجد نبوی کا دورہ بُک کرنا چاہتا ہوں", ms: "Assalamualaikum, saya ingin menempah Lawatan Masjid Nabawi", ru: "Здравствуйте, хочу забронировать экскурсию по Мечети Пророка" });
  } else if (type === 3 || String(type) === "3") {
    // 3. Book Tour (/book-tour/{id})
    message = mzPick(lang, { ar: cleanName
        ? `السلام عليكم، أرغب بحجز جولة ${cleanName}`
        : "السلام عليكم، أرغب بحجز جولة سياحية", en: cleanName
      ? `Hello, I would like to book the ${cleanName} tour`
      : "Hello, I would like to book a tour", fr: cleanName
      ? `Bonjour, je souhaite réserver la visite ${cleanName}`
      : "Bonjour, je souhaite réserver une visite", tr: cleanName
      ? `Merhaba, ${cleanName} turunu rezerve etmek istiyorum`
      : "Merhaba, bir tur rezerve etmek istiyorum", ur: cleanName
      ? `السلام علیکم، میں ${cleanName} کا دورہ بُک کرنا چاہتا ہوں`
      : "السلام علیکم، میں ایک دورہ بُک کرنا چاہتا ہوں", ms: cleanName
      ? `Assalamualaikum, saya ingin menempah lawatan ${cleanName}`
      : "Assalamualaikum, saya ingin menempah lawatan", ru: cleanName
      ? `Здравствуйте, хочу забронировать тур «${cleanName}»`
      : "Здравствуйте, хочу забронировать экскурсию" });
  } else {
    // 4. Book Path (/book-path/{id})
    message = mzPick(lang, { ar: cleanName
        ? `السلام عليكم، أرغب بحجز مسار ${cleanName}`
        : "السلام عليكم، أرغب بحجز مسار إثرائي", en: cleanName
      ? `Hello, I would like to book the ${cleanName} trail`
      : "Hello, I would like to book a trail experience", fr: cleanName
      ? `Bonjour, je souhaite réserver le parcours ${cleanName}`
      : "Bonjour, je souhaite réserver un parcours", tr: cleanName
      ? `Merhaba, ${cleanName} rotasını rezerve etmek istiyorum`
      : "Merhaba, bir rota deneyimi rezerve etmek istiyorum", ur: cleanName
      ? `السلام علیکم، میں ${cleanName} کا راستہ بُک کرنا چاہتا ہوں`
      : "السلام علیکم، میں ایک راستے کا تجربہ بُک کرنا چاہتا ہوں", ms: cleanName
      ? `Assalamualaikum, saya ingin menempah laluan ${cleanName}`
      : "Assalamualaikum, saya ingin menempah pengalaman laluan", ru: cleanName
      ? `Здравствуйте, хочу забронировать маршрут «${cleanName}»`
      : "Здравствуйте, хочу забронировать маршрут" });
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
