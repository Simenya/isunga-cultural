import Link from "next/link";

export const metadata = {
  title: "Reservation Request Received",
  robots: { index: false, follow: false }
};

export default function ThankYouPage() {
  return (
    <section className="simple-page">
      <div className="container simple-card">
        <p className="eyebrow">Webale · Thank you</p>
        <h1>Your request has been received.</h1>
        <p>Our community team will review your details and respond with availability. Your reservation is not confirmed until you hear from us.</p>
        <Link className="button button-primary" href="/">Return home</Link>
      </div>
    </section>
  );
}
