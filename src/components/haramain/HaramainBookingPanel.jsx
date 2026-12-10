"use client";

import { gaIds } from "@/lib/ga";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { getAttributionPayload } from "@/lib/attribution";
import { getPartnerId } from "@/lib/partnerAttribution";
import { trackAddToCart, trackBeginCheckout } from "@/lib/analytics";
import { dirOf } from "@/i18n/locales";
import { copyFor } from "./haramainCopy";
import { HARAMAIN_API, formatDate, formatSar, formatTime, formatUsd } from "./haramainApi";
import s from "./haramain.module.css";

async function readJson(res) {
	return res.json().catch(() => ({}));
}

function round2(n) {
	return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

/** Same arithmetic as the server (the server's amount is the one charged). */
function estimate(offer, mode, people, paymentType, promoPercent) {
	if (!offer) return null;
	const o = offer[mode];
	const tax = Number(offer.tax_percent) || 15;
	const gross = mode === "private" ? Number(o.price) : Number(o.price) * people;
	const unitOriginal = Math.max(Number(o.price_original) || 0, Number(o.price) || 0);
	const original = mode === "private" ? unitOriginal : unitOriginal * people;
	const base = round2(gross / (1 + tax / 100));
	const promo = round2((base * Math.max(0, Math.min(100, promoPercent))) / 100);
	const total = promo > 0 ? round2((base - promo) * (1 + tax / 100)) : round2(gross);
	const cashFee = paymentType === "cash" && offer.cash?.enabled ? Number(offer.cash.fee) || 0 : 0;
	return { original, offerDiscount: round2(Math.max(0, original - gross)), promoDiscount: round2(gross - total), cashFee, total: round2(total + cashFee) };
}

export default function HaramainBookingPanel({ packageId, lang = "ar", initialOffer = null, countryCode = "SA", isSaudi = true, tourName = "" }) {
	const c = copyFor(lang);
	const [offer, setOffer] = useState(initialOffer);
	const [loadState, setLoadState] = useState(initialOffer ? "ready" : "loading");
	const [mode, setMode] = useState(null);
	const [session, setSession] = useState(null); // shared date
	const [privDate, setPrivDate] = useState("");
	const [privSlots, setPrivSlots] = useState({ state: "idle", list: [] });
	const [privTime, setPrivTime] = useState("");
	const [name, setName] = useState("");
	const [whatsapp, setWhatsapp] = useState("");
	const [people, setPeople] = useState(1);
	const [payment, setPayment] = useState("online");
	const [promoCode, setPromoCode] = useState("");
	const [promo, setPromo] = useState(0);
	const [promoMsg, setPromoMsg] = useState("");
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");
	const tracked = useRef(false);
	const formRef = useRef(null);

	const loadOffer = useCallback(async () => {
		try {
			const res = await fetch(`${HARAMAIN_API}/landing/haramain/${packageId}/offer`, { headers: { lang }, cache: "no-store" });
			const json = await readJson(res);
			if (!res.ok || !json?.status) throw new Error();
			setOffer(json.data);
			setLoadState("ready");
		} catch {
			setLoadState((st) => (st === "ready" ? st : "error"));
		}
	}, [lang, packageId]);

	useEffect(() => {
		loadOffer();
		const onFocus = () => loadOffer();
		window.addEventListener("focus", onFocus);
		return () => window.removeEventListener("focus", onFocus);
	}, [loadOffer]);

	// Promo code carried from links / partner pages.
	useEffect(() => {
		try {
			const q = new URLSearchParams(window.location.search).get("promo_code")?.trim();
			const read = (k, e) => {
				const v = localStorage.getItem(k);
				const exp = Number(localStorage.getItem(e) || 0);
				return v && exp > Date.now() ? v : "";
			};
			const code = q || read("haramPromoCode", "haramPromoCodeExpiry") || read("partnerPromoCode", "partnerPromoCodeExpiry");
			if (code) setPromoCode(code);
		} catch {}
	}, []);

	const sessions = offer?.shared_sessions || [];
	const selectedSession = sessions.find((x) => x.date === session) || null;
	const bookingOpen = Boolean(offer?.booking_enabled && (offer?.shared?.enabled || offer?.private?.enabled || offer?.group?.enabled));
	const onlyGroup = Boolean(offer?.group?.enabled && !offer?.shared?.enabled && !offer?.private?.enabled);

	useEffect(() => {
		if (mode !== "shared" || selectedSession?.bookable) return;
		const first = sessions.find((x) => x.bookable);
		setSession(first ? first.date : null);
	}, [mode, sessions, selectedSession?.bookable]);

	// Slot modes (private tour, per-person group): earliest open date, then its times from the server.
	const slotMode = mode === "private" || mode === "group";
	const slotDates = mode === "group" ? offer?.group_dates : offer?.private_dates;
	useEffect(() => {
		if (!slotMode || privDate) return;
		const first = slotDates?.[0];
		if (first) setPrivDate(first);
	}, [slotMode, slotDates, privDate]);

	useEffect(() => {
		if (!slotMode || !privDate) return undefined;
		const ctl = new AbortController();
		setPrivSlots({ state: "loading", list: [] });
		setPrivTime("");
		fetch(`${HARAMAIN_API}/landing/haramain/${packageId}/private-slots?mode=${mode}&date=${privDate}`, { headers: { lang }, cache: "no-store", signal: ctl.signal })
			.then(readJson)
			.then((json) => {
				const list = Array.isArray(json?.data) ? json.data : [];
				setPrivSlots({ state: "ready", list });
				const firstOpen = list.find((x) => x.available);
				if (firstOpen) setPrivTime(firstOpen.time);
			})
			.catch((e) => {
				if (e?.name !== "AbortError") setPrivSlots({ state: "error", list: [] });
			});
		return () => ctl.abort();
	}, [lang, mode, packageId, privDate, slotMode]);

	const minPeople = mode === "group" ? Math.max(1, Number(offer?.group?.min_per_booking) || 1) : 1;
	const maxPeople = mode === "private"
		? Number(offer?.private?.max_people || 20)
		: mode === "group"
		? Math.max(minPeople, Number(offer?.group?.max_per_booking) || 50)
		: Math.max(1, Math.min(Number(offer?.shared?.max_per_booking || offer?.shared?.max_people || 20), Number(selectedSession?.seats_left ?? 20)));

	useEffect(() => {
		setPeople((p) => Math.min(Math.max(minPeople, p), maxPeople));
	}, [minPeople, maxPeople]);

	useEffect(() => {
		if (offer?.cash && !offer.cash.enabled) setPayment("online");
	}, [offer?.cash]);

	const quote = useMemo(() => (mode ? estimate(offer, mode, people, payment, promo) : null), [mode, offer, people, payment, promo]);
	const slotChosen = mode === "shared" ? Boolean(selectedSession?.bookable) : Boolean(privDate && privTime);

	const choose = (m) => {
		setMode(m);
		setError("");
		if (!tracked.current) {
			tracked.current = true;
			try {
				trackAddToCart({ busData: { id: packageId, name: tourName, type: 2 }, finalTotal: Number(offer?.[m]?.price) || 0 });
			} catch {}
		}
		window.requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
	};

	const applyPromo = async () => {
		if (!promoCode.trim()) return;
		setPromoMsg("");
		try {
			const q = new URLSearchParams({ promo_code: promoCode.trim(), promo_type: "tour" });
			const res = await fetch(`${HARAMAIN_API}/landing/coupons/check?${q}`, { headers: { lang } });
			const json = await readJson(res);
			const pct = Math.max(0, Number(json?.data?.discount_value) || 0);
			if (!res.ok || !json?.status || !pct) throw new Error();
			setPromo(pct);
			setPromoMsg(c.promoApplied(pct));
		} catch {
			setPromo(0);
			setPromoMsg(c.promoInvalid);
		}
	};

	const submit = async (e) => {
		e.preventDefault();
		setError("");
		if (!slotChosen) return setError(c.errSelect);
		if (!name.trim()) return setError(c.errName);
		const phone = parsePhoneNumberFromString(whatsapp || "");
		if (!phone?.isValid()) return setError(c.errPhone);
		setBusy(true);
		try {
			const partnerId = getPartnerId();
			const body = {
				mode,
				date: mode === "shared" ? selectedSession.date : privDate,
				time: mode === "shared" ? selectedSession.time : privTime,
				people,
				payment_type: payment,
				name: name.trim(),
				whatsapp: String(phone.nationalNumber).replace(/^0+/, ""),
				whatsapp_country_code: phone.countryCallingCode,
				promo_code: promo > 0 ? promoCode.trim() : null,
				package_id: packageId,
				channel: "web",
				...(partnerId ? { partner_id: partnerId } : {}),
				attribution: getAttributionPayload(),
				...gaIds(),
			};
			const res = await fetch(`${HARAMAIN_API}/landing/haramain/${packageId}/booking`, {
				method: "POST",
				headers: { "Content-Type": "application/json", Accept: "application/json", lang },
				body: JSON.stringify(body),
			});
			const json = await readJson(res);
			if (!res.ok || !json?.status || !json?.data?.token) {
				if (json?.code) loadOffer();
				throw new Error(json?.message || c.errGeneric);
			}
			try {
				trackBeginCheckout({ busData: { id: packageId, name: tourName, type: 2 }, finalTotal: Number(json.data.total) || 0, promoCode: body.promo_code || "", quantity: people });
			} catch {}
			window.location.href = json.data.payment_url || `/${lang}/haramain-booking/${json.data.token}`;
		} catch (err) {
			setError(err?.message || c.errGeneric);
			setBusy(false);
		}
	};

	const money = (v) => formatSar(v, lang);
	const usdHint = (v) => (!isSaudi ? <span className={s.usd}>≈ {formatUsd(v, lang)}</span> : null);
	const weekday = offer ? c.weekdays[(Number(offer.shared?.weekday) || 3) - 1] : "";

	const statusText = (x) => {
		if (x.status === "confirmed") return c.statusConfirmed;
		if (x.status === "full") return c.statusFull;
		if (x.status === "closed") return c.statusClosed;
		if (x.status === "cancelled") return c.statusCancelled;
		return c.statusAwaiting();
	};

	const renderOption = (m) => {
		const o = offer[m];
		if (!o) return null;
		const isShared = m === "shared";
		const isGroup = m === "group";
		const active = mode === m;
		const canPick = bookingOpen && o.enabled;
		const next = isShared ? sessions.find((x) => x.bookable) : null;
		// One start time (e.g. 8:30 PM every day): say it instead of "any available day and time".
		const oneTime = !isShared && Array.isArray(o.times) && o.times.length === 1 ? formatTime(o.times[0], lang) : "";
		const points = isShared
			? c.sharedPoints(o.min_people, o.max_people, o.confirm_hours_before)
			: isGroup
				? c.groupPoints(o.lead_hours || 48).map((x, i) => (i === 1 && oneTime ? `${c.dailyAt(oneTime)} · ${c.makkahTime}` : x))
				: c.privatePoints(o.lead_hours);
		const title = isShared ? c.sharedTitle : isGroup ? c.groupTitle : c.privateTitle;
		const unitText = isShared || isGroup ? c.perPerson : c.perGroup(o.max_people);
		// Booking closed (e.g. Prophet's Mosque for now): show the price only, no schedule or rules.
		if (!bookingOpen) {
			return (
				<div key={m} className={`${s.option} ${s.optionDisabled}`}>
					<div className={s.priceRow}>
						<strong className={s.price}>{money(o.price)}</strong>
						{o.price_original > o.price && <del>{money(o.price_original)}</del>}
						{o.savings_percent > 0 && <span className={s.save}>{c.save(o.savings_percent)}</span>}
					</div>
					<p className={s.unit}>{unitText} {usdHint(o.price)}</p>
				</div>
			);
		}
		// Once one option is chosen, the other folds into a compact row (switching stays one tap away).
		if (mode && !active && canPick) {
			return (
				<button type="button" key={m} className={s.optionCompact} onClick={() => choose(m)}>
					<span>{title}</span>
					<strong>{money(o.price)} <small>{unitText.split(/[,،]/)[0]}</small></strong>
				</button>
			);
		}
		return (
			<div key={m} className={`${s.option} ${active ? s.optionActive : ""} ${!canPick ? s.optionDisabled : ""}`}>
				<div className={s.optionHead}>
					<h3>{title}</h3>
					{!isGroup && <span className={s.tag}>{isShared ? c.sharedTag : c.privateTag}</span>}
				</div>
				<div className={s.priceRow}>
					<strong className={s.price}>{money(o.price)}</strong>
					{o.price_original > o.price && <del>{money(o.price_original)}</del>}
					{o.savings_percent > 0 && <span className={s.save}>{c.save(o.savings_percent)}</span>}
				</div>
				<p className={s.unit}>{unitText} {usdHint(o.price)}</p>
				<p className={s.when}>{isShared ? `${c.sharedWhen(weekday, formatTime(o.time, lang))} · ${c.makkahTime}` : oneTime ? `${c.dailyAt(oneTime)} · ${c.makkahTime}` : c.privateWhen}</p>
				<ul className={s.points}>{points.map((p) => <li key={p}>{p}</li>)}</ul>
				{isShared && next && canPick && <p className={s.nextLine}><span className={next.status === "confirmed" ? s.dotOk : s.dotWait} />{formatDate(next.date, lang, { weekday: "short", day: "numeric", month: "short" })} · {statusText(next)}</p>}
				{canPick && (
					<button type="button" className={active ? s.pickActive : s.pick} onClick={() => choose(m)} aria-pressed={active}>
						{active ? c.selected : c.select}
					</button>
				)}
			</div>
		);
	};

	return (
		<section id="booking" className={s.wrap} dir={dirOf(lang)} aria-labelledby="haramain-booking-title">
			<div className={s.card}>
				<div className={s.head}>
					<h2 id="haramain-booking-title">{onlyGroup ? c.bookTitle : bookingOpen || !offer ? c.chooseTitle : tourName || c.chooseTitle}</h2>
					<p>{c.vat}</p>
				</div>

				{loadState === "loading" && !offer && <p className={s.muted}>{c.loading}</p>}
				{loadState === "error" && !offer && (
					<p className={s.error}>{c.errGeneric} <button type="button" className={s.linkBtn} onClick={loadOffer}>{c.retry}</button></p>
				)}

				{offer && (
					<div className={s.options}>
						{(offer.shared?.enabled || (!offer.booking_enabled && !offer.group?.enabled)) && renderOption("shared")}
						{offer.group?.enabled && renderOption("group")}
						{offer.private?.enabled && renderOption("private")}
					</div>
				)}

				{offer && !bookingOpen && (
					<div className={s.notice} role="status">
						<strong>{c.noDates}</strong>
						<span>{c.noDatesHint}</span>
					</div>
				)}

				{offer && bookingOpen && mode && (
					<form ref={formRef} className={s.form} onSubmit={submit} noValidate>
						<fieldset className={s.block} disabled={busy}>
							<legend>{mode === "shared" ? c.chooseDate : c.chooseDay}</legend>
							{mode === "shared" && (
								sessions.length === 0 ? <p className={s.muted}>{c.noShared}</p> : (
									<div className={s.chips}>
										{sessions.map((x) => (
											<button type="button" key={x.date} disabled={!x.bookable} onClick={() => setSession(x.date)}
												className={`${s.chip} ${session === x.date ? s.chipActive : ""}`} aria-pressed={session === x.date}>
												<span className={s.chipDate}>{formatDate(x.date, lang, { weekday: "short", day: "numeric", month: "short" })}</span>
												<span className={s.chipMeta}>{statusText(x)}</span>
											</button>
										))}
									</div>
								)
							)}
							{(mode === "private" || mode === "group") && (
								<>
									<input type="date" className={s.input} value={privDate} min={slotDates?.[0] || undefined}
										max={slotDates?.[slotDates.length - 1] || undefined}
										onChange={(e) => setPrivDate(e.target.value)} aria-label={c.chooseDay} />
									<p className={s.hint}>{mode === "private" || mode === "group" ? `${c.leadNote(offer[mode]?.lead_hours || 48)} ` : ""}{c.makkahTime}</p>
									<div className={s.subLabel}>{c.chooseTime}</div>
									{privSlots.state === "loading" && <p className={s.muted}>{c.loading}</p>}
									{privSlots.state === "ready" && !privSlots.list.some((x) => x.available) && <p className={s.muted}>{c.noPrivateDay}</p>}
									<div className={s.chips}>
										{privSlots.list.map((x) => (
											<button type="button" key={x.time} disabled={!x.available} onClick={() => setPrivTime(x.time)}
												className={`${s.chip} ${s.chipTime} ${privTime === x.time ? s.chipActive : ""}`} aria-pressed={privTime === x.time}>
												{formatTime(x.time, lang)}
											</button>
										))}
									</div>
								</>
							)}
						</fieldset>

						<fieldset className={s.block} disabled={busy}>
							<label className={s.field}>
								<span>{c.name}</span>
								<input className={s.input} autoComplete="name" value={name} maxLength={100} onChange={(e) => setName(e.target.value)} placeholder={c.namePlaceholder} required />
							</label>
							<label className={s.field}>
								<span>{c.whatsapp}</span>
								<div className={s.phone} dir="ltr">
									<PhoneInput defaultCountry={(countryCode || "SA").toLowerCase()} value={whatsapp} onChange={setWhatsapp} forceDialCode
										inputProps={{ autoComplete: "tel", inputMode: "tel", "aria-label": c.whatsapp }} />
								</div>
								<small className={s.hint}>{c.whatsappHint}</small>
							</label>
							<div className={s.field}>
								<div className={s.rowBetween}><span>{c.guests}</span>{mode === "private" && <small className={s.hint}>{c.guestsRange(1, maxPeople)}</small>}{mode === "group" && <small className={s.hint}>{c.minBooking(minPeople)}</small>}</div>
								<div className={s.counter}>
									<button type="button" onClick={() => setPeople((p) => Math.max(minPeople, p - 1))} disabled={people <= minPeople} aria-label="−">−</button>
									<output aria-live="polite">{people}</output>
									<button type="button" onClick={() => setPeople((p) => Math.min(maxPeople, p + 1))} disabled={people >= maxPeople} aria-label="+">+</button>
								</div>
							</div>
							{offer.cash?.enabled && (
								<div className={s.field}>
									<span>{c.payment}</span>
									<div className={s.payments}>
										<label className={payment === "online" ? s.payActive : s.pay}>
											<input type="radio" name="hrm-pay" checked={payment === "online"} onChange={() => setPayment("online")} />
											<span>{c.online}</span><small>{c.onlineHint}</small>
										</label>
										<label className={payment === "cash" ? s.payActive : s.pay}>
											<input type="radio" name="hrm-pay" checked={payment === "cash"} onChange={() => setPayment("cash")} />
											<span>{c.cash}</span><small>{c.cashHint(offer.cash.fee)}</small>
										</label>
									</div>
								</div>
							)}
							<div className={s.field}>
								<span>{c.promo}</span>
								<div className={s.promoRow}>
									<input className={s.input} value={promoCode} onChange={(e) => { setPromoCode(e.target.value); setPromo(0); setPromoMsg(""); }} placeholder={c.promoPlaceholder} />
									<button type="button" className={s.secondary} onClick={applyPromo}>{c.applyPromo}</button>
								</div>
								{promoMsg && <small className={promo > 0 ? s.ok : s.error}>{promoMsg}</small>}
							</div>
						</fieldset>

						{quote && (
							<div className={s.summary} aria-live="polite">
								<h3>{c.summary}</h3>
								<div><span>{c.originalPrice}{mode !== "private" ? ` (${people} × ${money(Math.max(offer[mode].price_original, offer[mode].price))})` : ""}</span><span>{money(quote.original)}</span></div>
								{quote.offerDiscount > 0 && <div className={s.discount}><span>{c.offerDiscount}</span><span>−{money(quote.offerDiscount)}</span></div>}
								{quote.promoDiscount > 0 && <div className={s.discount}><span>{c.promoDiscount}</span><span>−{money(quote.promoDiscount)}</span></div>}
								{quote.cashFee > 0 && <div><span>{c.cashFee}</span><span>{money(quote.cashFee)}</span></div>}
								<div className={s.total}><span>{c.total}</span><span>{money(quote.total)} {usdHint(quote.total)}</span></div>
								<small className={s.hint}>{c.vat}. {c.totalNote}</small>
							</div>
						)}

						{mode === "shared" && <p className={s.conditions}>{c.sharedConditions(offer.shared.confirm_hours_before)}</p>}
						{error && <p className={s.error} role="alert">{error}</p>}
						<button type="submit" className={s.submit} disabled={busy || !slotChosen}>
							{busy ? c.processing : payment === "cash" ? c.submitCash : c.submitOnline}
						</button>
						<p className={s.terms}>
							{c.terms} <a href={`/${lang}/terms-and-conditions`}>{c.termsLink}</a> {c.and} <a href={`/${lang}/cancellation-policy`}>{c.cancellationLink}</a>.
						</p>
						{payment === "online" && <p className={s.secure}>{c.secure}</p>}
					</form>
				)}
			</div>
		</section>
	);
}
