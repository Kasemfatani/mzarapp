"use client";

import { gaQuery } from "@/lib/ga";
import { useCallback, useEffect, useState } from "react";
import { dirOf } from "@/i18n/locales";
import { experiencePath } from "@/lib/experiences";
import { haramainBookingPageCopy } from "./haramainCopy";
import { HARAMAIN_API, formatDate, formatSar, formatTime } from "./haramainApi";
import s from "./haramain.module.css";

const WHATSAPP = "966580121025";

export default function HaramainBookingStatus({ token, lang = "ar", payment = null }) {
	const c = haramainBookingPageCopy[lang] || haramainBookingPageCopy.en;
	const [state, setState] = useState("loading");
	const [b, setB] = useState(null);
	const [busy, setBusy] = useState(false);
	const [msg, setMsg] = useState("");
	const [moveDate, setMoveDate] = useState("");

	const load = useCallback(async () => {
		try {
			const res = await fetch(`${HARAMAIN_API}/landing/haramain/booking/${encodeURIComponent(token)}`, { headers: { lang }, cache: "no-store" });
			const json = await res.json().catch(() => ({}));
			if (!res.ok || !json?.status) throw new Error();
			setB(json.data);
			setMoveDate(json.data?.choice?.sessions?.[0]?.date || "");
			setState("ready");
		} catch {
			setState("notfound");
		}
	}, [lang, token]);

	useEffect(() => {
		load();
	}, [load]);

	const choose = async (choice) => {
		setBusy(true);
		setMsg("");
		try {
			const res = await fetch(`${HARAMAIN_API}/landing/haramain/booking/${encodeURIComponent(token)}/choice`, {
				method: "POST",
				headers: { "Content-Type": "application/json", Accept: "application/json", lang },
				body: JSON.stringify(choice === "refund" ? { choice } : { choice, date: moveDate }),
			});
			const json = await res.json().catch(() => ({}));
			if (!res.ok || !json?.status) throw new Error(json?.message || "");
			setB(json.data);
			setMsg(c.done);
		} catch (e) {
			setMsg(e?.message || "");
			load();
		} finally {
			setBusy(false);
		}
	};

	const payAgain = async () => {
		setBusy(true);
		try {
			const res = await fetch(`${HARAMAIN_API}/landing/haramain/booking/${encodeURIComponent(token)}/pay${gaQuery() ? `?${gaQuery()}` : ""}`, { headers: { lang }, cache: "no-store" });
			const json = await res.json().catch(() => ({}));
			if (json?.data?.payment_url) {
				window.location.href = json.data.payment_url;
				return;
			}
			load();
		} catch {}
		setBusy(false);
	};

	if (state === "loading") return <main className={`${s.wrap} ${s.page}`} dir={dirOf(lang)}><p className={s.muted}>{c.loading}</p></main>;
	if (state === "notfound" || !b) return <main className={`${s.wrap} ${s.page}`} dir={dirOf(lang)}><h1>{c.title}</h1><p className={s.banner + " " + s.bannerErr}>{c.notFound}</p></main>;

	const statusClass = b.status === "confirmed" ? s.statusConfirmed : ["cancelled"].includes(b.status) ? s.statusCancelled : "";
	const paymentText = b.payment_status === "paid" ? c.payment.paid : b.payment_status === "refunded" ? c.payment.refunded : b.payment_type === "cash" ? c.payment.cash : c.payment.unpaid;
	const showPaid = payment === "paid" && b.payment_status === "paid";
	const showFailed = payment === "failed" || payment === "error";

	return (
		<main className={`${s.wrap} ${s.page}`} dir={dirOf(lang)}>
			<h1>{c.title}</h1>
			<span className={`${s.statusBadge} ${statusClass}`}>{c.status[b.status] || b.status}</span>

			{showPaid && <p className={`${s.banner} ${s.bannerOk}`}>{c.paidOk}</p>}
			{showFailed && b.payment_status !== "paid" && <p className={`${s.banner} ${s.bannerErr}`}>{c.paidFail}</p>}
			{b.status === "awaiting" && <p className={`${s.banner} ${s.bannerWarn}`}>{c.awaitingNote(b.confirm_hours_before || 24)}</p>}
			{b.payment_type === "online" && b.payment_status !== "paid" && !["cancelled", "refunded", "refund_requested"].includes(b.status) && (
				<button type="button" className={s.submit} style={{ width: "100%", marginBottom: 8 }} disabled={busy} onClick={payAgain}>{c.payAgain}</button>
			)}

			<dl className={s.details}>
				<div><dt>{c.ref}</dt><dd dir="ltr">{b.ref}</dd></div>
				<div><dt>{c.tour}</dt><dd>{b.tour} — {c.mode[b.mode] || ""}</dd></div>
				<div><dt>{c.date}</dt><dd>{formatDate(b.date, lang)} · {formatTime(b.time, lang)}</dd></div>
				<div><dt>{c.people}</dt><dd>{b.people}</dd></div>
				{b.meeting_point && <div><dt>{c.meeting}</dt><dd>{b.meeting_point}</dd></div>}
				<div><dt>{c.total}</dt><dd>{b.price_original > b.total && <del className={s.muted} style={{ marginInlineEnd: 6 }}>{formatSar(b.price_original, lang)}</del>}{formatSar(b.total, lang)} · {paymentText}</dd></div>
			</dl>

			{b.choice?.pending && (
				<section className={s.card}>
					<h2 className={s.head}>{c.chooseTitle}</h2>
					<p className={s.hint}>{c.chooseText}</p>
					<div className={s.options} style={{ marginTop: 12 }}>
						<div className={s.option}>
							<h3 style={{ margin: 0 }}>{c.refund}</h3>
							{b.choice.refund_amount > 0 && <p className={s.unit}>{c.refundAmount(formatSar(b.choice.refund_amount, lang))}</p>}
							<button type="button" className={s.pick} disabled={busy} onClick={() => choose("refund")}>{c.refund}</button>
						</div>
						<div className={s.option}>
							<h3 style={{ margin: 0 }}>{c.moveTo}</h3>
							{b.choice.sessions?.length ? (
								<>
									<div className={s.chips} style={{ marginTop: 10 }}>
										{b.choice.sessions.map((x) => (
											<button type="button" key={x.date} className={`${s.chip} ${moveDate === x.date ? s.chipActive : ""}`} onClick={() => setMoveDate(x.date)} aria-pressed={moveDate === x.date}>
												<span className={s.chipDate}>{formatDate(x.date, lang, { weekday: "short", day: "numeric", month: "short" })}</span>
												<span className={s.chipMeta}>{formatTime(x.time, lang)}</span>
											</button>
										))}
									</div>
									<button type="button" className={s.pickActive} disabled={busy || !moveDate} onClick={() => choose("reschedule")}>{c.move}</button>
								</>
							) : <p className={s.muted}>{c.noSessions}</p>}
						</div>
					</div>
				</section>
			)}
			{msg && <p className={`${s.banner} ${s.bannerOk}`}>{msg}</p>}

			<p style={{ marginTop: 20, display: "flex", gap: 16, flexWrap: "wrap" }}>
				<a href={`${experiencePath(b.package_id, lang)}`} className={s.linkBtn}>{c.back}</a>
				<a href={`https://wa.me/${WHATSAPP}`} className={s.linkBtn} target="_blank" rel="noopener noreferrer">{c.help}</a>
			</p>
		</main>
	);
}
