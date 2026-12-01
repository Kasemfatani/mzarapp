// Booking steps and confirmation pages: useful for visitors, not as search results.
// noindex keeps them out of Google (no duplicate titles / thin pages); follow keeps link signals.
export const metadata = {
	robots: { index: false, follow: true },
};

export default function Layout({ children }) {
	return children;
}
