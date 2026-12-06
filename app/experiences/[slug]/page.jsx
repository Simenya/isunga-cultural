import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { experiences, site } from "@/data/site";

export function generateStaticParams() {
  return experiences.map((experience) => ({ slug: experience.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const experience = experiences.find((item) => item.id === slug);
  if (!experience) return {};
  return {
    title: experience.title,
    description: `${experience.summary} ${experience.duration}. Book this community-led experience near Kibale National Park.`,
    alternates: { canonical: `/experiences/${experience.id}` },
    openGraph: {
      title: experience.title,
      description: experience.summary,
      url: `/experiences/${experience.id}`,
      images: [{ url: experience.image, alt: experience.title }]
    }
  };
}

export default async function ExperiencePage({ params }) {
  const { slug } = await params;
  const experience = experiences.find((item) => item.id === slug);
  if (!experience) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: experience.title,
    description: experience.summary,
    image: `${site.url}${experience.image}`,
    touristType: experience.categories,
    provider: { "@type": "LocalBusiness", name: site.name, url: site.url },
    offers: { "@type": "Offer", description: experience.price, availability: "https://schema.org/InStock" }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="experience-hero">
        <Image src={experience.image} alt={`${experience.title} near Kibale National Park`} fill priority sizes="100vw" />
        <div className="hero-overlay" />
        <div className="container experience-hero-content">
          <Link href="/#experiences" className="back-link">← All experiences</Link>
          <p className="eyebrow light">{experience.location}</p>
          <h1>{experience.title}</h1>
          <p>{experience.summary}</p>
        </div>
      </section>

      <section className="section experience-detail">
        <div className="container detail-grid">
          <div className="detail-content">
            {experience.sections.map((section) => (
              <article key={section.title}>
                <h2>{section.title}</h2>
                <div className="rich-text" dangerouslySetInnerHTML={{ __html: section.content }} />
              </article>
            ))}
          </div>
          <aside className="booking-card" aria-label="Experience booking details">
            <p className="price">{experience.price}</p>
            <dl>
              <div><dt>Duration</dt><dd>{experience.duration}</dd></div>
              <div><dt>Location</dt><dd>{experience.location}</dd></div>
              <div><dt>Included</dt><dd>{experience.included}</dd></div>
            </dl>
            <Link className="button button-primary full" href={`/book?experience=${experience.id}`}>Request this experience</Link>
            <p className="small">Availability and final details are confirmed by our local team.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
