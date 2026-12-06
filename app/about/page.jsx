import Image from "next/image";
import Link from "next/link";
import { publicAsset } from "@/lib/site-assets";

export const metadata = {
  title: "About Our Community",
  description: "Meet the people and purpose behind Isunga Cultural Community Tours and learn how community tourism supports conservation and livelihoods near Kibale.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Isunga Cultural Community Tours",
    description: "A community tourism story rooted in culture, conservation and opportunity in western Uganda.",
    url: "/about",
    images: [publicAsset("/images/isunga-1.png")]
  }
};

const goals = [
  "Promote and conserve Batooro and Bakiga cultures",
  "Promote culinary and cultural tourism in Uganda",
  "Protect wildlife and restore indigenous trees",
  "Create local employment and sustainable livelihoods"
];

const projects = ["Education for orphans", "Safe water", "Indigenous tree planting", "Beekeeping", "Organic vegetable growing", "Poultry keeping"];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-hero" style={{ backgroundImage: `url("${publicAsset("/images/isunga-1.png")}")` }}>
        <div className="container page-hero-content">
          <p className="eyebrow light">Our story</p>
          <h1>A community protecting its culture, landscape and future.</h1>
          <p>Isunga Cultural Community Tours was founded in 2017 to connect meaningful travel with opportunity for the people living beside Kibale National Park.</p>
        </div>
      </section>

      <section className="section story-section">
        <div className="container story-grid">
          <div className="story-image tall-image">
            <Image src={publicAsset("/images/isunga-2.jpg")} alt="A member of the Isunga community in western Uganda" fill sizes="(max-width: 800px) 100vw, 45vw" />
          </div>
          <div className="story-copy">
            <p className="eyebrow">Why Isunga began</p>
            <h2>Tourism can help people and nature flourish together.</h2>
            <p>Founder Thadeus Ayebale saw the pressures faced by families living beside wildlife habitats while studying travel and tourism management at Makerere University. He created a community-based tourism organisation to build understanding, protect wildlife and generate local income.</p>
            <p>Isunga’s natural gifts—cold springs, crater lakes, tropical forest and remarkable birdlife—sit alongside living Batooro and Bakiga traditions. Community members share cuisine, music, dance, crafts, homestays and guided adventures with visitors.</p>
            <p>Our office is next to the Kibale Conservation Area headquarters in Isunga, south of Fort Portal. The name Isunga comes from “Kusuunga”, meaning “watching”—a reflection of the unique landscape people have long travelled here to see.</p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow">What guides us</p>
            <h2>Local ownership. Lasting impact.</h2>
          </div>
          <div className="value-grid">
            <article><span>Vision</span><h3>A strong, self-sustaining community association</h3><p>To provide outstanding tourism experiences while building a resilient humanitarian organisation.</p></article>
            <article><span>Mission</span><h3>Opportunity through skills and employment</h3><p>To improve local living standards through capacity building, meaningful work and community services.</p></article>
          </div>
          <ul className="goal-list">
            {goals.map((goal) => <li key={goal}><span aria-hidden="true">✓</span>{goal}</li>)}
          </ul>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="container projects-grid">
          <div>
            <p className="eyebrow">Projects you can support</p>
            <h2>Travel that continues to give back.</h2>
            <p>Our projects create employment and provide access to food, education, income and a healthier environment. Booking a locally hosted experience is one direct way to contribute.</p>
            <Link className="button button-primary" href="/book">Plan a community visit</Link>
          </div>
          <div className="project-tags">
            {projects.map((project, index) => <div key={project}><span>{String(index + 1).padStart(2, "0")}</span>{project}</div>)}
          </div>
        </div>
      </section>
    </>
  );
}
