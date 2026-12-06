import { Suspense } from "react";
import ReservationForm from "@/components/ReservationForm";
import { site } from "@/data/site";
import { publicAsset } from "@/lib/site-assets";

export const metadata = {
  title: "Book a Cultural Tour",
  description: "Request a community-led cultural, nature or adventure tour near Kibale National Park with Isunga Cultural Community Tours.",
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Book an Isunga Community Experience",
    description: "Tell us what you would like to experience in western Uganda and our local team will help plan your visit.",
    url: "/book",
    images: [publicAsset("/images/slide-3.jpg")]
  }
};

export default function BookPage() {
  return (
    <>
      <section className="page-hero book-hero" style={{ backgroundImage: `url("${publicAsset("/images/slide-3.jpg")}")` }}>
        <div className="container page-hero-content">
          <p className="eyebrow light">Make a reservation</p>
          <h1>Let’s plan your Isunga experience.</h1>
          <p>Share your preferred activity, date and group size. Our local team will reply with availability and everything you need to know.</p>
        </div>
      </section>
      <section className="section booking-section">
        <div className="container booking-grid">
          <div className="booking-info">
            <p className="eyebrow">Before you arrive</p>
            <h2>Personal, flexible and locally organised.</h2>
            <p>We adapt the pace and details of many experiences to suit your group. Tell us about accessibility requirements, children in your group or any dietary preferences.</p>
            <div className="contact-card">
              <span>Prefer to speak directly?</span>
              <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>
          <div className="form-card">
            <h2>Reservation details</h2>
            <Suspense fallback={<p>Loading reservation form…</p>}><ReservationForm /></Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
