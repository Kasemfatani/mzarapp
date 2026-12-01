"use client";

import { useEffect, useState } from "react";
import { Facebook, Linkedin, Link2, MessageCircle, Send, Share2 } from "lucide-react";
import { pushDataLayer } from "@/lib/analytics";
import s from "./editorial.module.css";

function XIcon(props) {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
			<path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.7H5.57l11.1 14.5Z" />
		</svg>
	);
}

/**
 * Share buttons. `url` is the canonical article URL (server-provided) so shares
 * never carry tracking parameters from the current address bar.
 */
export function ShareTools({ url, title, isAr, position = "top" }) {
	const [copied, setCopied] = useState(false);
	const [canNative, setCanNative] = useState(false);

	useEffect(() => {
		setCanNative(typeof navigator !== "undefined" && typeof navigator.share === "function");
	}, []);

	const u = encodeURIComponent(url);
	const t = encodeURIComponent(title);
	const links = [
		{ key: "whatsapp", label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, Icon: MessageCircle },
		{ key: "x", label: "X", href: `https://x.com/intent/post?text=${t}&url=${u}`, Icon: XIcon },
		{ key: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: Facebook },
		{ key: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: Linkedin },
		{ key: "telegram", label: "Telegram", href: `https://t.me/share/url?url=${u}&text=${t}`, Icon: Send },
	];

	const track = (method) => pushDataLayer({ event: "article_share", share_method: method, share_position: position });

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(url);
		} catch {
			const ta = document.createElement("textarea");
			ta.value = url;
			document.body.appendChild(ta);
			ta.select();
			try {
				document.execCommand("copy");
			} catch {}
			ta.remove();
		}
		setCopied(true);
		track("copy_link");
		setTimeout(() => setCopied(false), 2200);
	};

	const shareLabel = isAr ? "مشاركة عبر" : "Share on";

	return (
		<div className={`${s.iconBtns} ${s.noPrint}`} role="group" aria-label={isAr ? "مشاركة المقال" : "Share this article"}>
			{canNative ? (
				<button
					type="button"
					className={s.iconBtn}
					aria-label={isAr ? "مشاركة" : "Share"}
					onClick={async () => {
						try {
							await navigator.share({ title, url });
							track("native");
						} catch {}
					}}
				>
					<Share2 aria-hidden="true" />
				</button>
			) : null}
			{links.map(({ key, label, href, Icon }) => (
				<a
					key={key}
					className={s.iconBtn}
					href={href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={`${shareLabel} ${label}`}
					title={label}
					onClick={() => track(key)}
				>
					<Icon aria-hidden="true" />
				</a>
			))}
			<button
				type="button"
				className={s.iconBtn}
				onClick={copy}
				aria-label={isAr ? "نسخ رابط المقال" : "Copy article link"}
			>
				<Link2 aria-hidden="true" />
			</button>
			<span className={s.toast} role="status" aria-live="polite">
				{copied ? (isAr ? "تم نسخ الرابط" : "Link copied") : ""}
			</span>
		</div>
	);
}
