import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ExperienceGrid from "@/components/ExperienceGrid";
import { experiences, site, testimonials } from "@/data/site";
import { publicAsset } from "@/lib/site-assets";

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "TouristInformationCenter"],
  name: site.name,
  url: site.url,
  image: `${site.url}/images/slide-1.jpg`,
  description: site.description,
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: "Kibale National Park Headquarters, Isunga", addressRegion: "Western Region", addressCountry: "UG" },
  sameAs: [site.socials.facebook, site.socials.instagram, site.socials.tripadvisor, site.socials.tiktok],
  makesOffer: experiences.map((experience) => ({ "@type": "Offer", itemOffered: { "@type": "TouristTrip", name: experience.title, url: `${site.url}/experiences/${experience.id}` } }))
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <HeroSlider />

      <section className="portfolio-area section-gap" id="experiences" aria-labelledby="experiences-title">
        <div className="container">
          <div className="section-title">
            <h2 id="experiences-title">Discover Our Authentic Experiences</h2>
            <p>From vibrant cultural encounters to thrilling nature treks, find your perfect adventure.</p>
          </div>
          <ExperienceGrid experiences={experiences} />
        </div>
      </section>

      <section className="purpose-banner" id="community" aria-labelledby="purpose-title" style={{ backgroundImage: `url("${publicAsset("/images/service-bg.jpg")}")` }}>
        <div className="purpose-overlay" />
        <div className="container purpose-copy">
          <h2 id="purpose-title">Tour with Purpose</h2>
          <p>Choosing Isunga means you are directly empowering the local community and preserving our precious culture and environment.</p>
        </div>
      </section>
      <section className="purpose-cards" aria-label="Why tour with Isunga">
        <div className="container purpose-grid">
          <article><span aria-hidden="true">♟</span><h3>Community-Led</h3><p>Our tours are run by and for the people of Isunga, ensuring your visit makes a real impact.</p></article>
          <article><span aria-hidden="true">♥</span><h3>Authentic Connection</h3><p>We offer more than just a tour; we invite you to be part of our community and share in our way of life.</p></article>
          <article><span aria-hidden="true">●</span><h3>Prime Location</h3><p>We are perfectly located at the headquarters of Kibale National Park, the primate capital of the world.</p></article>
        </div>
      </section>

      <section className="review-area section-gap" id="testimonials" aria-labelledby="testimonials-title">
        <div className="container">
          <div className="section-title">
            <h2 id="testimonials-title">How Our Visitors felt for Us</h2>
            <p>Real experiences from our community guests</p>
          </div>
          <div className="review-grid">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.name}>
                <div><strong>{testimonial.name}</strong><span aria-label="5 out of 5 stars">★★★★★</span></div>
                <p>{testimonial.text}</p>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="map-section" aria-labelledby="map-title">
        <div className="container">
          <div className="section-title">
            <h2 id="map-title">Find Us in Isunga</h2>
            <p>We’re located at the heart of Isunga, on the edge of Kibale National Park — easy to reach and surrounded by breathtaking scenery.</p>
          </div>
          <iframe className="map" title="Map showing Isunga Cultural Community Tours" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.6705141583057!2d30.333270399999996!3d0.49318370000000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17622d710b59d135%3A0x40674325856355bb!2sIsunga%20Cultural%20Community%20Tours!5e0!3m2!1sen!2srw!4v1760461085243!5m2!1sen!2srw" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <p className="map-book"><Link href="/book">Make a reservation</Link></p>
        </div>
      </section>
    </>
  );
}
