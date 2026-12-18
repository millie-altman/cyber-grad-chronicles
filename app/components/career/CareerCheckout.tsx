import BookingLink from "../BookingLink";

export default function CareerCheckout({ href, label }: { href?: string; label: string }) {
  const className = "career-button career-button-primary career-button-full";

  return href?.trim() ? (
    <>
      <a className={className} href={href.trim()} aria-label={`Buy now - ${label}`}>
        Buy now
      </a>
      <BookingLink className="career-booking-link">
        Not sure which to pick? Book a free intro call
      </BookingLink>
    </>
  ) : (
    <button className={className} type="button" disabled>
      Purchasing Coming Soon
    </button>
  );
}

