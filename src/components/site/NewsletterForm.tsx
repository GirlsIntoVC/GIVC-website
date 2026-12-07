// Beehiiv subscribe form, shared by the home page and the events page.
export function NewsletterForm({ id = "newsletter-email", className = "" }: { id?: string; className?: string }) {
  return (
    <form action="https://girlsintovc.beehiiv.com/subscribe" method="get" target="_blank" className={`flex max-w-md flex-col gap-3 sm:flex-row ${className}`}>
      <label htmlFor={id} className="sr-only">Email address</label>
      <input
        id={id}
        type="email"
        name="email"
        required
        placeholder="you@example.com"
        className="w-full rounded-full border border-navy/20 bg-white px-5 py-3 text-sm text-navy outline-none placeholder:text-navy/40 focus:border-hot"
      />
      <button type="submit" className="rounded-full bg-hot px-8 py-3 text-sm font-bold text-white transition hover:bg-navy">
        Subscribe
      </button>
    </form>
  );
}
