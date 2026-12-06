import { publicAsset } from "@/lib/site-assets";

export const metadata = {
  title: "News and Stories",
  description: "News and stories from Isunga Cultural Community Tours.",
  alternates: { canonical: "/blog" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "News and Stories",
    description: "News and stories from Isunga Cultural Community Tours.",
    url: "/blog",
    images: [publicAsset("/images/isunga-community-tour-1.jpg")]
  }
};

export default function BlogPage() {
  return (
    <>
      <section className="page-hero news-hero" style={{ backgroundImage: `url("${publicAsset("/images/isunga-community-tour-1.jpg")}")` }} aria-labelledby="blog-title">
        <div className="container page-hero-content">
          <h1 id="blog-title">News and Stories</h1>
        </div>
      </section>
      <section className="news-listing" aria-labelledby="stories-title">
        <div className="container">
          <div className="section-title">
            <h2 id="stories-title">Stories</h2>
          </div>
          <div className="news-empty-state">
            <p>No new stories.</p>
          </div>
        </div>
      </section>
    </>
  );
}
