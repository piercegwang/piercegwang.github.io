import { useId } from "react";
import { NEWSLETTER_ENDPOINT } from "../lib/newsletter";

/**
 * Concert mailing list signup. A plain HTML form posting to Buttondown, so it works without JavaScript.
 * Buttondown handles the confirmation step and the unsubscribe link.
 * Styled for paper-on-color backgrounds (the events header and the footer).
 */
export default function NewsletterForm({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <form action={NEWSLETTER_ENDPOINT} method="post" className={className}>
      <label htmlFor={id} className="block text-sm font-semibold uppercase tracking-widest">
        Concert announcements by email
      </label>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          id={id}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-w-0 flex-1 border border-paper/50 bg-paper px-3 py-2 text-base text-ink placeholder:text-ink/60"
        />
        <button
          type="submit"
          className="bg-red px-5 py-2 font-semibold text-paper underline-offset-4 hover:underline"
        >
          Subscribe
        </button>
      </div>
      <p className="mt-2 text-xs opacity-80">
        Concert news only. You can unsubscribe from any email.
      </p>
    </form>
  );
}
