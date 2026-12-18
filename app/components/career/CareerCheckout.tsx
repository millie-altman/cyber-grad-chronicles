export default function CareerCheckout({ href, label }: { href?: string; label: string }) {
  const className = "career-button career-button-primary career-button-full";

  return href?.trim() ? (
    <a className={className} href={href.trim()} aria-label={`Buy now - ${label}`}>
      Buy now
    </a>
  ) : (
    <button className={className} type="button" disabled>
      Purchasing Coming Soon
    </button>
  );
}

